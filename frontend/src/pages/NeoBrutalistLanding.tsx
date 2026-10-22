import React, { useState } from 'react';
import {
  Zap,
  Activity,
  Cpu,
  SlidersHorizontal,
  KeyRound,
  Radar,
  Bot,
  Shield,
  ShieldAlert,
  Check,
  X,
  Star,
  ArrowRight,
  ExternalLink,
  Laptop,
  Flame,
  Terminal,
  Globe,
  Code2,
  Share2,
  Disc
} from 'lucide-react';
import { soundFx } from '../components/AudioAlerts';

interface NeoBrutalistLandingProps {
  onNavigate: (tabId: string) => void;
  onSimulateBurst: () => void;
}

export const NeoBrutalistLanding: React.FC<NeoBrutalistLandingProps> = ({
  onNavigate,
  onSimulateBurst
}) => {
  const [mockPacketsCount, setMockPacketsCount] = useState<number>(54820);
  const [mockAttacksCount, setMockAttacksCount] = useState<number>(14912);
  const [mockThreatScore, setMockThreatScore] = useState<number>(84);
  const [mockSimulating, setMockSimulating] = useState<boolean>(false);

  const handleMockSurge = () => {
    soundFx.playAlert();
    setMockSimulating(true);
    setMockPacketsCount((prev) => prev + 120);
    setMockAttacksCount((prev) => prev + 42);
    setMockThreatScore(96);
    onSimulateBurst();
    setTimeout(() => setMockSimulating(false), 1200);
  };

  const marqueeBrands = [
    'ACME DEFENSE',
    'GLOBEX CYBER',
    'INITECH CLOUD',
    'MASSIVE DYNAMIC',
    'UMBRELLA SECURITY',
    'STARK DEFENSE',
    'CYBERDYNE SYSTEMS',
    'WAYNE ENTERPRISES',
    'TYRELL AI LABS',
    'SPECTRE PROTOCOL'
  ];

  return (
    <div className="font-satoshi text-black min-h-screen select-none">
      {/* =========================================================================
          1. NAVIGATION
          Fixed header at top-0, h-20, background #ffe17c, border-b-2 border-black.
          Left: Logo with a 10x10 black square icon containing a #ffe17c bolt.
          Center: Horizontal links in bold Satoshi.
          Right: 'Start Free Trial' button (Black background, white text, 2px border, hard shadow).
         ========================================================================= */}
      <header className="sticky top-0 z-50 h-20 bg-[#ffe17c] border-b-2 border-black px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('hub')}>
          <div className="w-10 h-10 bg-[#171e19] border-2 border-black flex items-center justify-center shadow-brutal-4">
            <Zap className="w-6 h-6 text-[#ffe17c] fill-[#ffe17c]" />
          </div>
          <div>
            <span className="font-cabinet font-extrabold text-xl md:text-2xl tracking-tighter text-black uppercase">
              NEXUS <span className="text-[#171e19]">AI-NIDS</span>
            </span>
            <span className="hidden sm:inline-block ml-2 text-[10px] font-cabinet font-bold px-1.5 py-0.5 bg-white border-2 border-black text-black">
              v2.0 PRO
            </span>
          </div>
        </div>

        {/* Center Links */}
        <nav className="hidden lg:flex items-center gap-8 font-bold text-sm tracking-tight text-black">
          <a href="#overview" className="hover:underline decoration-2 underline-offset-4">
            Overview
          </a>
          <a href="#problem-solution" className="hover:underline decoration-2 underline-offset-4">
            Comparison
          </a>
          <a href="#features" className="hover:underline decoration-2 underline-offset-4">
            Features
          </a>
          <a href="#how-it-works" className="hover:underline decoration-2 underline-offset-4">
            How It Works
          </a>
          <a href="#personas" className="hover:underline decoration-2 underline-offset-4">
            Solutions
          </a>
          <a href="#testimonials" className="hover:underline decoration-2 underline-offset-4">
            Testimonials
          </a>
        </nav>

        {/* Action CTAs */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              soundFx.playClick();
              onNavigate('nids-dashboard');
            }}
            className="hidden sm:inline-flex btn-neo-secondary px-4 py-2 text-xs font-cabinet uppercase"
          >
            Live Console
          </button>
          <button
            onClick={() => {
              soundFx.playClick();
              onNavigate('detection');
            }}
            className="btn-neo-primary px-5 py-2.5 text-xs font-cabinet uppercase"
          >
            Start Free Trial
          </button>
        </div>
      </header>

      {/* =========================================================================
          2. HERO SECTION
          Two-column grid on #ffe17c background with radial dot pattern.
          Left column: Badge 'NEW: AI Content Assistant 2.0' (White, pill-shaped, 2px border).
          Heading: 'Cabinet Grotesk' 8xl, black, with one keyword using -webkit-text-stroke: 2px black and transparent fill.
          CTA group: Primary black button with 8px hard shadow, secondary white button with 4px hard shadow.
          Right column: Browser mockup (White, 2px border, 12px hard shadow) showing dashboard with revenue charts and sage panels.
         ========================================================================= */}
      <section id="overview" className="bg-neo-yellow-dots border-b-2 border-black px-6 md:px-12 py-12 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-black shadow-brutal-4">
              <span className="w-2.5 h-2.5 rounded-full bg-black animate-pulse" />
              <span className="font-cabinet font-bold text-xs uppercase tracking-wider text-black">
                NEW: AI AUTONOMOUS NIDS & SOC FUSION 2.0
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-cabinet font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.92] tracking-tighter text-black uppercase">
              STOP ATTACKS <br />
              <span className="text-stroke-brutal">AUTONOMOUS</span> <br />
              AT LINE SPEED.
            </h1>

            {/* Subtext in Satoshi */}
            <p className="text-base sm:text-lg font-medium text-[#171e19] max-w-xl leading-relaxed">
              Supervised Machine Learning inference trained on the NSL-KDD benchmark dataset. 
              Detect Neptune SYN floods, port sweeps, and Cobalt Strike C2 tunnels in under <strong>1.4ms</strong> with zero alert fatigue.
            </p>

            {/* CTA Group */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => {
                  soundFx.playClick();
                  onNavigate('nids-dashboard');
                }}
                className="btn-neo-primary px-7 py-4 text-sm font-cabinet tracking-wide uppercase flex items-center gap-2.5"
              >
                <span>Launch Live SOC Console</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  soundFx.playClick();
                  onNavigate('detection');
                }}
                className="btn-neo-secondary px-6 py-4 text-sm font-cabinet tracking-wide uppercase flex items-center gap-2"
              >
                <Cpu className="w-4 h-4" />
                <span>Test Bench Benchmarks</span>
              </button>
            </div>

            {/* Metric Micro-Badges */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t-2 border-black max-w-lg">
              <div className="bg-white border-2 border-black p-2.5 shadow-brutal-4 text-center">
                <div className="font-cabinet font-extrabold text-xl text-black">96.7%</div>
                <div className="text-[10px] font-bold text-slate-600 uppercase">Model Precision</div>
              </div>
              <div className="bg-[#b7c6c2] border-2 border-black p-2.5 shadow-brutal-4 text-center">
                <div className="font-cabinet font-extrabold text-xl text-black">1.4 ms</div>
                <div className="text-[10px] font-bold text-black uppercase">Inference Speed</div>
              </div>
              <div className="bg-white border-2 border-black p-2.5 shadow-brutal-4 text-center">
                <div className="font-cabinet font-extrabold text-xl text-black">20 Dim</div>
                <div className="text-[10px] font-bold text-slate-600 uppercase">NSL-KDD Features</div>
              </div>
            </div>
          </div>

          {/* Right Column: Browser Mockup Dashboard */}
          <div className="lg:col-span-6">
            <div className="bg-white border-2 border-black rounded-2xl shadow-brutal-12 overflow-hidden">
              {/* Browser Header Bar */}
              <div className="bg-[#171e19] px-4 py-3 flex items-center justify-between border-b-2 border-black">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f57] border border-black/40" />
                  <span className="w-3 h-3 rounded-full bg-[#febc2e] border border-black/40" />
                  <span className="w-3 h-3 rounded-full bg-[#28c840] border border-black/40" />
                </div>
                <div className="px-4 py-1 rounded bg-[#272727] text-[11px] font-mono text-[#b7c6c2] border border-black/50">
                  https://nexus-soc.local/live-defense
                </div>
                <span className="text-[10px] font-cabinet font-bold text-[#ffe17c]">DEFCON 2</span>
              </div>

              {/* Browser Content Area */}
              <div className="p-5 space-y-4 bg-white">
                {/* Top Metrics Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-[#b7c6c2] border-2 border-black p-3 rounded-xl shadow-brutal-4">
                    <span className="text-[10px] font-bold uppercase text-black">INSPECTED FLOWS</span>
                    <div className="font-cabinet font-extrabold text-2xl text-black font-mono">
                      {mockPacketsCount.toLocaleString()}
                    </div>
                    <span className="text-[9px] font-bold text-emerald-800">100% WIRE-SPEED</span>
                  </div>

                  <div className="bg-[#ffe17c] border-2 border-black p-3 rounded-xl shadow-brutal-4">
                    <span className="text-[10px] font-bold uppercase text-black">ATTACKS BLOCKED</span>
                    <div className="font-cabinet font-extrabold text-2xl text-black font-mono">
                      {mockAttacksCount.toLocaleString()}
                    </div>
                    <span className="text-[9px] font-bold text-red-800">RF DETECTED</span>
                  </div>

                  <div className="bg-[#171e19] border-2 border-black p-3 rounded-xl shadow-brutal-4 text-white">
                    <span className="text-[10px] font-bold uppercase text-[#b7c6c2]">THREAT GAUGE</span>
                    <div className="font-cabinet font-extrabold text-2xl text-[#ffe17c] font-mono">
                      {mockThreatScore}%
                    </div>
                    <span className="text-[9px] font-bold text-red-400">CRITICAL SURGE</span>
                  </div>
                </div>

                {/* Interactive Attack Stream Preview */}
                <div className="border-2 border-black rounded-xl p-3 bg-[#f8fafc]">
                  <div className="flex items-center justify-between pb-2 border-b-2 border-black mb-2 text-xs font-bold">
                    <span className="flex items-center gap-1.5 font-cabinet">
                      <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                      LIVE ANOMALY STREAM (NSL-KDD CLASSIFIER)
                    </span>
                    <button
                      onClick={handleMockSurge}
                      disabled={mockSimulating}
                      className="btn-neo-sage px-2.5 py-1 text-[11px] font-cabinet uppercase"
                    >
                      {mockSimulating ? 'Surging...' : '+ Simulate Attack'}
                    </button>
                  </div>

                  <div className="space-y-1.5 font-mono text-[11px]">
                    <div className="flex items-center justify-between p-2 bg-red-100/90 border border-black rounded">
                      <div className="flex items-center gap-2">
                        <span className="px-1.5 py-0.5 bg-red-600 text-white font-bold rounded text-[9px]">ATTACK</span>
                        <span className="font-bold">185.220.101.17:443</span>
                      </div>
                      <span className="font-bold text-red-700">DoS (Neptune Flood)</span>
                      <span className="font-bold">99.2%</span>
                    </div>

                    <div className="flex items-center justify-between p-2 bg-amber-100/90 border border-black rounded">
                      <div className="flex items-center gap-2">
                        <span className="px-1.5 py-0.5 bg-amber-600 text-black font-bold rounded text-[9px]">PROBE</span>
                        <span className="font-bold">194.26.29.112:80</span>
                      </div>
                      <span className="font-bold text-amber-800">Port Sweep Scan</span>
                      <span className="font-bold">96.4%</span>
                    </div>

                    <div className="flex items-center justify-between p-2 bg-emerald-100/90 border border-black rounded">
                      <div className="flex items-center gap-2">
                        <span className="px-1.5 py-0.5 bg-emerald-600 text-white font-bold rounded text-[9px]">NORMAL</span>
                        <span className="font-bold">10.24.8.31:52100</span>
                      </div>
                      <span className="font-bold text-emerald-800">HTTPS Authorized</span>
                      <span className="font-bold">98.9%</span>
                    </div>
                  </div>
                </div>

                {/* Mockup Action Button */}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-bold text-slate-500 font-mono">Active Model: Random Forest (Best)</span>
                  <button
                    onClick={() => onNavigate('traffic')}
                    className="btn-neo-primary px-4 py-2 text-xs font-cabinet uppercase flex items-center gap-1.5"
                  >
                    <span>Full Traffic Stream</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. SOCIAL PROOF MARQUEE
          Full-width bar, background #171e19, border-b-2 border-black.
          Continuous horizontal marquee of brand names in Cabinet Grotesk, color #b7c6c2, 50% opacity.
         ========================================================================= */}
      <section className="bg-[#171e19] border-b-2 border-black py-4 overflow-hidden">
        <div className="animate-brutal-marquee flex items-center gap-12 whitespace-nowrap">
          {[...marqueeBrands, ...marqueeBrands].map((brand, idx) => (
            <div key={idx} className="flex items-center gap-12 shrink-0">
              <span className="font-cabinet font-extrabold text-xl md:text-2xl tracking-wider text-[#b7c6c2]/50 uppercase">
                {brand}
              </span>
              <span className="w-2.5 h-2.5 bg-[#ffe17c] rotate-45 shrink-0" />
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          4. PROBLEM VS SOLUTION
          White background section. Two large 3xl-rounded cards side-by-side.
          Card A (Problem): #f4f4f5, 2px dashed gray border, 70% opacity.
          Card B (Solution): #ffe17c, 2px solid black border, 8px hard shadow.
         ========================================================================= */}
      <section id="problem-solution" className="bg-white border-b-2 border-black px-6 md:px-12 py-16 md:py-24">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block px-3 py-1 bg-[#ffe17c] border-2 border-black font-cabinet font-bold text-xs uppercase shadow-brutal-4">
              PARADIGM SHIFT
            </span>
            <h2 className="font-cabinet font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-black uppercase">
              Why Static Firewalls Fail & AI Prevails
            </h2>
            <p className="text-base text-slate-600 font-medium">
              Human analysts drown in 10,000+ false alarms daily. Nexus fuses unsupervised flow telemetry with instantaneous autonomous quarantine.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Card A: Problem */}
            <div className="bg-[#f4f4f5] border-2 border-dashed border-gray-400 opacity-75 rounded-3xl p-8 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-100 border-2 border-red-400 flex items-center justify-center text-red-600">
                  <X className="w-6 h-6 stroke-[3]" />
                </div>
                <div>
                  <h3 className="font-cabinet font-extrabold text-2xl text-slate-800 uppercase">
                    Legacy Rule-Based SIEM & IDS
                  </h3>
                  <span className="text-xs font-bold text-slate-500 font-mono">Traditional Regex & Snort Rules</span>
                </div>
              </div>

              <ul className="space-y-4 text-sm font-bold text-slate-700">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-md bg-red-200 text-red-800 flex items-center justify-center shrink-0">
                    <X className="w-4 h-4 stroke-[3]" />
                  </span>
                  <span>Alert Fatigue: 85% of notifications are false positives, causing real breaches to be missed.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-md bg-red-200 text-red-800 flex items-center justify-center shrink-0">
                    <X className="w-4 h-4 stroke-[3]" />
                  </span>
                  <span>Zero-Day Blindspot: Fixed signature matching completely fails against mutated or polymorphic payloads.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-md bg-red-200 text-red-800 flex items-center justify-center shrink-0">
                    <X className="w-4 h-4 stroke-[3]" />
                  </span>
                  <span>Slow Manual Triage: Average response time exceeds 4.2 hours before an analyst isolates a compromised endpoint.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-md bg-red-200 text-red-800 flex items-center justify-center shrink-0">
                    <X className="w-4 h-4 stroke-[3]" />
                  </span>
                  <span>Siloed Telemetry: Wazuh, Zeek, and firewall logs exist in separate disconnected tools.</span>
                </li>
              </ul>
            </div>

            {/* Card B: Solution */}
            <div className="bg-[#ffe17c] border-2 border-black rounded-3xl p-8 space-y-6 shadow-brutal-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-black border-2 border-black flex items-center justify-center text-[#ffe17c]">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <div>
                  <h3 className="font-cabinet font-extrabold text-2xl text-black uppercase">
                    Nexus AI-NIDS Autonomous Fusion
                  </h3>
                  <span className="text-xs font-bold text-black font-mono">Supervised ML + Real-Time Playbooks</span>
                </div>
              </div>

              <ul className="space-y-4 text-sm font-bold text-black">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-md bg-black text-[#ffe17c] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                  <span>1.4ms Classification: Evaluates 20 discriminative NSL-KDD flow features at line speed.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-md bg-black text-[#ffe17c] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                  <span>96.68% Precision: Multi-tree ensemble virtually eliminates false alarms on normal enterprise traffic.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-md bg-black text-[#ffe17c] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                  <span>One-Click Containment: Instant BGP blackholing, Velociraptor process kill, and endpoint network isolation.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-md bg-black text-[#ffe17c] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                  <span>MITRE ATT&CK Matrix: Automatic mapping of every detection to standardized adversary tactics (T1059, T1071, T1499).</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. FEATURE GRID
          Background #ffe17c, border-y-2 border-black.
          3-column grid of white cards. Each card: 2px border, 4px hard shadow.
          Top of card features a 16x16 icon box in #b7c6c2 that turns #ffe17c on hover.
          Headings are Cabinet Grotesk 2xl.
         ========================================================================= */}
      <section id="features" className="bg-[#ffe17c] border-b-2 border-black px-6 md:px-12 py-16 md:py-24">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block px-3 py-1 bg-white border-2 border-black font-cabinet font-bold text-xs uppercase shadow-brutal-4">
              CAPABILITIES
            </span>
            <h2 className="font-cabinet font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-black uppercase">
              Engineered For Complete Cyber Dominance
            </h2>
            <p className="text-base text-black font-medium">
              Every layer of the intrusion detection and incident response lifecycle unified under a high-velocity command interface.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="bg-white border-2 border-black p-6 rounded-xl shadow-brutal-4 space-y-4 transition-transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-[#b7c6c2] hover:bg-[#ffe17c] transition-colors border-2 border-black flex items-center justify-center shadow-brutal-4">
                <Activity className="w-8 h-8 text-black" />
              </div>
              <h3 className="font-cabinet font-extrabold text-2xl text-black uppercase">
                Wire-Speed Packet Stream
              </h3>
              <p className="text-sm font-medium text-slate-700 leading-relaxed">
                Persistent WebSocket telemetry broadcaster streaming simulated NSL-KDD packet flows with live protocol decoding and buffer inspection.
              </p>
              <button
                onClick={() => onNavigate('traffic')}
                className="text-xs font-cabinet font-bold flex items-center gap-1.5 uppercase hover:underline"
              >
                <span>Launch Stream</span> <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Feature 2 */}
            <div className="bg-white border-2 border-black p-6 rounded-xl shadow-brutal-4 space-y-4 transition-transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-[#b7c6c2] hover:bg-[#ffe17c] transition-colors border-2 border-black flex items-center justify-center shadow-brutal-4">
                <Cpu className="w-8 h-8 text-black" />
              </div>
              <h3 className="font-cabinet font-extrabold text-2xl text-black uppercase">
                Dual ML Inference Engine
              </h3>
              <p className="text-sm font-medium text-slate-700 leading-relaxed">
                Real-time scoring comparing 100-estimator Random Forest (96.7% precision) with Decision Tree classifiers across 20 numerical flow features.
              </p>
              <button
                onClick={() => onNavigate('detection')}
                className="text-xs font-cabinet font-bold flex items-center gap-1.5 uppercase hover:underline"
              >
                <span>Test Features</span> <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Feature 3 */}
            <div className="bg-white border-2 border-black p-6 rounded-xl shadow-brutal-4 space-y-4 transition-transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-[#b7c6c2] hover:bg-[#ffe17c] transition-colors border-2 border-black flex items-center justify-center shadow-brutal-4">
                <SlidersHorizontal className="w-8 h-8 text-black" />
              </div>
              <h3 className="font-cabinet font-extrabold text-2xl text-black uppercase">
                Containment Playbooks
              </h3>
              <p className="text-sm font-medium text-slate-700 leading-relaxed">
                Authorized defensive countermeasures: Host quarantine, firewall rule deployment, and credential revocation with tamper-evident audit logging.
              </p>
              <button
                onClick={() => onNavigate('response')}
                className="text-xs font-cabinet font-bold flex items-center gap-1.5 uppercase hover:underline"
              >
                <span>View Playbooks</span> <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Feature 4 */}
            <div className="bg-white border-2 border-black p-6 rounded-xl shadow-brutal-4 space-y-4 transition-transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-[#b7c6c2] hover:bg-[#ffe17c] transition-colors border-2 border-black flex items-center justify-center shadow-brutal-4">
                <KeyRound className="w-8 h-8 text-black" />
              </div>
              <h3 className="font-cabinet font-extrabold text-2xl text-black uppercase">
                MITRE ATT&CK Matrix
              </h3>
              <p className="text-sm font-medium text-slate-700 leading-relaxed">
                Instant visual correlation of active intrusions against Reconnaissance, Execution, Persistence, Command & Control, and Impact tactics.
              </p>
              <button
                onClick={() => onNavigate('mitre')}
                className="text-xs font-cabinet font-bold flex items-center gap-1.5 uppercase hover:underline"
              >
                <span>Explore Matrix</span> <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Feature 5 */}
            <div className="bg-white border-2 border-black p-6 rounded-xl shadow-brutal-4 space-y-4 transition-transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-[#b7c6c2] hover:bg-[#ffe17c] transition-colors border-2 border-black flex items-center justify-center shadow-brutal-4">
                <Radar className="w-8 h-8 text-black" />
              </div>
              <h3 className="font-cabinet font-extrabold text-2xl text-black uppercase">
                VirusTotal Threat Intel
              </h3>
              <p className="text-sm font-medium text-slate-700 leading-relaxed">
                Live reputation lookups for suspect IP addresses, sha256 malware hashes, ASNs, and known threat actor attributions (APT29, Cozy Bear).
              </p>
              <button
                onClick={() => onNavigate('threat')}
                className="text-xs font-cabinet font-bold flex items-center gap-1.5 uppercase hover:underline"
              >
                <span>Lookup IOC</span> <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Feature 6 */}
            <div className="bg-white border-2 border-black p-6 rounded-xl shadow-brutal-4 space-y-4 transition-transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-[#b7c6c2] hover:bg-[#ffe17c] transition-colors border-2 border-black flex items-center justify-center shadow-brutal-4">
                <Bot className="w-8 h-8 text-black" />
              </div>
              <h3 className="font-cabinet font-extrabold text-2xl text-black uppercase">
                Autonomous SOC Copilot
              </h3>
              <p className="text-sm font-medium text-slate-700 leading-relaxed">
                Natural-language cyber reasoning engine providing threat remediation guidance, PowerShell analysis, and executive brief summaries.
              </p>
              <button
                onClick={() => onNavigate('copilot')}
                className="text-xs font-cabinet font-bold flex items-center gap-1.5 uppercase hover:underline"
              >
                <span>Ask Copilot</span> <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. HOW IT WORKS
          Dark mode section (Background #171e19).
          3-step horizontal flow. Steps are marked by large 24x24 circles with 4px colored 'glow' borders (Sage, Yellow, White).
          Steps are connected by a dark gray #272727 horizontal line.
         ========================================================================= */}
      <section id="how-it-works" className="bg-[#171e19] border-b-2 border-black text-white px-6 md:px-12 py-16 md:py-24">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block px-3 py-1 bg-[#171e19] border-2 border-[#b7c6c2] text-[#b7c6c2] font-cabinet font-bold text-xs uppercase">
              WORKFLOW ARCHITECTURE
            </span>
            <h2 className="font-cabinet font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight uppercase">
              Three Steps To Perimeter Neutralization
            </h2>
            <p className="text-base text-[#b7c6c2] font-medium">
              From raw network packet arrival to autonomous host quarantine in under two milliseconds.
            </p>
          </div>

          <div className="relative">
            {/* Connecting Horizontal Line */}
            <div className="hidden lg:block absolute top-12 left-12 right-12 h-1 bg-[#272727] -z-0" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
              {/* Step 1: Sage Border */}
              <div className="bg-[#272727]/60 border-2 border-black p-6 rounded-2xl space-y-4">
                <div className="w-24 h-24 rounded-full bg-[#171e19] border-4 border-[#b7c6c2] flex items-center justify-center font-cabinet font-extrabold text-3xl text-[#b7c6c2] shadow-[0_0_15px_rgba(183,198,194,0.4)] mx-auto lg:mx-0">
                  01
                </div>
                <h3 className="font-cabinet font-extrabold text-2xl text-white uppercase pt-2">
                  1. Wire-Speed Ingestion
                </h3>
                <p className="text-sm text-[#b7c6c2] font-medium leading-relaxed">
                  Raw TCP/UDP socket payloads are inspected and transformed into 20 numerical parameters: duration, service, TCP flag (S0, REJ, SF), byte counts, and error rates.
                </p>
              </div>

              {/* Step 2: Yellow Border */}
              <div className="bg-[#272727]/60 border-2 border-black p-6 rounded-2xl space-y-4">
                <div className="w-24 h-24 rounded-full bg-[#171e19] border-4 border-[#ffe17c] flex items-center justify-center font-cabinet font-extrabold text-3xl text-[#ffe17c] shadow-[0_0_15px_rgba(255,225,124,0.4)] mx-auto lg:mx-0">
                  02
                </div>
                <h3 className="font-cabinet font-extrabold text-2xl text-white uppercase pt-2">
                  2. Random Forest Inference
                </h3>
                <p className="text-sm text-[#b7c6c2] font-medium leading-relaxed">
                  Trained scikit-learn ensemble scores feature vectors in 1.4ms. Anomalies are classified into DoS (SYN Flood), Probe (Port Scan), or R2L intrusion vectors.
                </p>
              </div>

              {/* Step 3: White Border */}
              <div className="bg-[#272727]/60 border-2 border-black p-6 rounded-2xl space-y-4">
                <div className="w-24 h-24 rounded-full bg-[#171e19] border-4 border-white flex items-center justify-center font-cabinet font-extrabold text-3xl text-white shadow-[0_0_15px_rgba(255,255,255,0.4)] mx-auto lg:mx-0">
                  03
                </div>
                <h3 className="font-cabinet font-extrabold text-2xl text-white uppercase pt-2">
                  3. Autonomous Containment
                </h3>
                <p className="text-sm text-[#b7c6c2] font-medium leading-relaxed">
                  SOC Nexus triggers automated playbooks: host network isolation via Wazuh agent, firewall BGP null-routing of malicious IP, and correlation into MITRE matrix.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. USE CASE PERSONAS
          White background. 3-column bento-style grid.
          Card 1: Sage (#b7c6c2). Card 2: Yellow (#ffe17c) with 8px hard shadow. Card 3: Dark Gray (#272727) with white text.
          Each card features a white 'pill' badge at the top indicating the user type.
         ========================================================================= */}
      <section id="personas" className="bg-white border-b-2 border-black px-6 md:px-12 py-16 md:py-24">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block px-3 py-1 bg-[#ffe17c] border-2 border-black font-cabinet font-bold text-xs uppercase shadow-brutal-4">
              ROLE SPECIALIZATION
            </span>
            <h2 className="font-cabinet font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-black uppercase">
              Built For Every Tier Of Defense
            </h2>
            <p className="text-base text-slate-600 font-medium">
              Purpose-crafted interfaces tailored for front-line triage analysts, network engineers, and executive directors.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Persona 1: Sage */}
            <div className="bg-[#b7c6c2] border-2 border-black rounded-2xl p-8 space-y-6 shadow-brutal-4">
              <div className="inline-block px-3 py-1 bg-white border-2 border-black rounded-full font-cabinet font-bold text-xs uppercase text-black">
                FOR SOC TIER 1 & 2 ANALYSTS
              </div>
              <h3 className="font-cabinet font-extrabold text-3xl text-black uppercase">
                Rapid Incident Triage
              </h3>
              <p className="text-sm text-black font-medium leading-relaxed">
                Eliminate alert fatigue. Receive prioritized alerts with verified confidence scores, process tree lineage, and one-click playbook execution.
              </p>
              <ul className="space-y-2.5 text-xs font-bold text-black border-t-2 border-black pt-4">
                <li>• Live investigation status transitions (Open, Investigating, Contained)</li>
                <li>• Pre-correlated Wazuh SIEM and Zeek network events</li>
                <li>• Instant MITRE technique mapping (T1059.001, T1071.001)</li>
              </ul>
            </div>

            {/* Persona 2: Yellow with 8px hard shadow */}
            <div className="bg-[#ffe17c] border-2 border-black rounded-2xl p-8 space-y-6 shadow-brutal-8">
              <div className="inline-block px-3 py-1 bg-white border-2 border-black rounded-full font-cabinet font-bold text-xs uppercase text-black">
                FOR NETWORK & DEVSECOPS ENGINEERS
              </div>
              <h3 className="font-cabinet font-extrabold text-3xl text-black uppercase">
                High-Volume Flow Monitoring
              </h3>
              <p className="text-sm text-black font-medium leading-relaxed">
                Stream and filter thousands of packets per second. Tweak individual NSL-KDD parameters in the interactive test bench to audit model behavior.
              </p>
              <ul className="space-y-2.5 text-xs font-bold text-black border-t-2 border-black pt-4">
                <li>• Filter by protocol (TCP, UDP, ICMP) and classification status</li>
                <li>• Test synthetic DoS Neptune and Port Sweep attack bursts</li>
                <li>• Export packet pcaps and comprehensive audit logs</li>
              </ul>
            </div>

            {/* Persona 3: Dark Gray */}
            <div className="bg-[#272727] text-white border-2 border-black rounded-2xl p-8 space-y-6 shadow-brutal-4">
              <div className="inline-block px-3 py-1 bg-white border-2 border-black rounded-full font-cabinet font-bold text-xs uppercase text-black">
                FOR CISOS & SECURITY DIRECTORS
              </div>
              <h3 className="font-cabinet font-extrabold text-3xl text-white uppercase">
                Executive Threat Overview
              </h3>
              <p className="text-sm text-[#b7c6c2] font-medium leading-relaxed">
                High-level visibility into enterprise threat posture. DEFCON risk meters, automated PDF containment reports, and regulatory compliance evidence.
              </p>
              <ul className="space-y-2.5 text-xs font-bold text-[#b7c6c2] border-t-2 border-black/40 pt-4">
                <li>• Real-time DEFCON score (0 to 100) reflecting active incident severity</li>
                <li>• Executive Incident Reports formatted for audit boards</li>
                <li>• Comprehensive compliance logging of all containment actions</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          8. TESTIMONIALS
          Background #b7c6c2. Grid of 3 white cards.
          Unique styling: Cards have asymmetric corner rounding (Top-Right and Bottom-Left are 3xl, Top-Left and Bottom-Right are 2px).
          Includes a 5-star rating in #ffbc2e yellow.
         ========================================================================= */}
      <section id="testimonials" className="bg-[#b7c6c2] border-b-2 border-black px-6 md:px-12 py-16 md:py-24">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block px-3 py-1 bg-white border-2 border-black font-cabinet font-bold text-xs uppercase shadow-brutal-4">
              COMMUNITY EVIDENCE
            </span>
            <h2 className="font-cabinet font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-black uppercase">
              Proven Against Active Zero-Day Breaches
            </h2>
            <p className="text-base text-black font-medium">
              Evaluated by enterprise red teams and defensive cyber security operations leads worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-white border-2 border-black rounded-tr-3xl rounded-bl-3xl rounded-tl-xs rounded-br-xs p-8 shadow-brutal-4 space-y-5">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#febc2e] text-[#febc2e]" />
                ))}
              </div>
              <p className="text-sm font-medium text-slate-800 leading-relaxed italic">
                "The Random Forest model flagged an advanced obfuscated PowerShell payload in WIN-CLIENT-01 within two seconds of staging. The automated containment playbook saved our core DC."
              </p>
              <div className="border-t-2 border-black pt-4">
                <div className="font-cabinet font-extrabold text-base text-black">Elena Rostova</div>
                <div className="text-xs font-bold text-slate-500">Principal Incident Response Lead, FinTech Global</div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white border-2 border-black rounded-tr-3xl rounded-bl-3xl rounded-tl-xs rounded-br-xs p-8 shadow-brutal-4 space-y-5">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#febc2e] text-[#febc2e]" />
                ))}
              </div>
              <p className="text-sm font-medium text-slate-800 leading-relaxed italic">
                "We benchmarked the NSL-KDD test bench against our internal honeypot traffic. 96.7% precision is not marketing hype—it accurately separated legitimate web traffic from SYN flood bursts."
              </p>
              <div className="border-t-2 border-black pt-4">
                <div className="font-cabinet font-extrabold text-base text-black">Marcus Vance</div>
                <div className="text-xs font-bold text-slate-500">Chief Network Architect, CloudMatrix Systems</div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-white border-2 border-black rounded-tr-3xl rounded-bl-3xl rounded-tl-xs rounded-br-xs p-8 shadow-brutal-4 space-y-5">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#febc2e] text-[#febc2e]" />
                ))}
              </div>
              <p className="text-sm font-medium text-slate-800 leading-relaxed italic">
                "Having the interactive MITRE ATT&CK matrix tied directly to real-time Zeek and Wazuh alerts makes executive risk reporting effortless. Best cyber platform we have deployed."
              </p>
              <div className="border-t-2 border-black pt-4">
                <div className="font-cabinet font-extrabold text-base text-black">Dr. Aris Thorne</div>
                <div className="text-xs font-bold text-slate-500">VP of Cyber Threat Intelligence, AeroDefense</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          9. FINAL CTA & FOOTER
          Final CTA on #ffe17c with large centered heading.
          Footer in #171e19 with 4 columns. Social icons are 10x10 squares (#272727) with light gray borders that turn Yellow/Black on hover.
         ========================================================================= */}
      <section className="bg-neo-yellow-dots border-b-2 border-black px-6 md:px-12 py-20 md:py-28 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="inline-block px-4 py-1.5 bg-black text-[#ffe17c] border-2 border-black rounded-full font-cabinet font-extrabold text-xs uppercase tracking-wider">
            IMMEDIATE DEFENSE DEPLOYMENT
          </div>

          <h2 className="font-cabinet font-extrabold text-4xl sm:text-6xl md:text-7xl leading-tight text-black tracking-tight uppercase">
            Ready To Neutralize Intrusions In Sub-Milliseconds?
          </h2>

          <p className="text-lg font-medium text-black max-w-2xl mx-auto">
            Launch the unified AI-NIDS Machine Learning engine and SOC Nexus Command Center. Full local runtime, zero cloud dependency.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 pt-4">
            <button
              onClick={() => {
                soundFx.playSuccess();
                onNavigate('nids-dashboard');
              }}
              className="btn-neo-primary px-8 py-4 text-base font-cabinet tracking-wide uppercase flex items-center gap-2"
            >
              <span>Launch Live System Now</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <a
              href="http://127.0.0.1:8000/api/download-zip"
              download="soc-nexus-ai-nids-merged.zip"
              className="btn-neo-secondary px-7 py-4 text-base font-cabinet tracking-wide uppercase"
            >
              Download Full Project ZIP
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#171e19] text-[#b7c6c2] px-6 md:px-12 py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-[#272727]">
          {/* Col 1 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-black border-2 border-[#ffe17c] flex items-center justify-center">
                <Zap className="w-6 h-6 text-[#ffe17c] fill-[#ffe17c]" />
              </div>
              <span className="font-cabinet font-extrabold text-2xl text-white tracking-tight uppercase">
                NEXUS <span className="text-[#ffe17c]">SOC</span>
              </span>
            </div>
            <p className="text-xs text-[#b7c6c2] leading-relaxed">
              Unified Cyber Security Operations Center & Supervised NSL-KDD Machine Learning Network Intrusion Detection Engine.
            </p>
            {/* Social Icons 10x10 squares (#272727) that turn Yellow/Black on hover */}
            <div className="flex items-center gap-2 pt-2">
              <a
                href="#"
                className="w-10 h-10 bg-[#272727] border border-gray-600 flex items-center justify-center text-[#b7c6c2] hover:bg-[#ffe17c] hover:text-black hover:border-black transition-colors"
                title="Global Network"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#272727] border border-gray-600 flex items-center justify-center text-[#b7c6c2] hover:bg-[#ffe17c] hover:text-black hover:border-black transition-colors"
                title="Source Code"
              >
                <Code2 className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#272727] border border-gray-600 flex items-center justify-center text-[#b7c6c2] hover:bg-[#ffe17c] hover:text-black hover:border-black transition-colors"
                title="Share & Telemetry"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#272727] border border-gray-600 flex items-center justify-center text-[#b7c6c2] hover:bg-[#ffe17c] hover:text-black hover:border-black transition-colors"
              >
                <Disc className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2 */}
          <div className="space-y-3">
            <h4 className="font-cabinet font-extrabold text-sm text-white uppercase tracking-wider">
              AI-NIDS ENGINE
            </h4>
            <ul className="space-y-2 text-xs font-bold">
              <li>
                <button onClick={() => onNavigate('traffic')} className="hover:text-[#ffe17c]">
                  Live Traffic Stream
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('detection')} className="hover:text-[#ffe17c]">
                  ML Test Bench
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('metrics')} className="hover:text-[#ffe17c]">
                  Random Forest Benchmarks
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('analytics')} className="hover:text-[#ffe17c]">
                  Protocol Threat Analytics
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('traffic-logs')} className="hover:text-[#ffe17c]">
                  Raw Packet Audit Logs
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-3">
            <h4 className="font-cabinet font-extrabold text-sm text-white uppercase tracking-wider">
              SOC OPERATIONS
            </h4>
            <ul className="space-y-2 text-xs font-bold">
              <li>
                <button onClick={() => onNavigate('hub')} className="hover:text-[#ffe17c]">
                  Command Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('alerts')} className="hover:text-[#ffe17c]">
                  Alerts Triage Center
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('response')} className="hover:text-[#ffe17c]">
                  Containment Playbooks
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('mitre')} className="hover:text-[#ffe17c]">
                  MITRE ATT&CK Matrix
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('threat')} className="hover:text-[#ffe17c]">
                  Threat Intel & IOCs
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('endpoints')} className="hover:text-[#ffe17c]">
                  Endpoint Forensics
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="space-y-3">
            <h4 className="font-cabinet font-extrabold text-sm text-white uppercase tracking-wider">
              SYSTEM & LOCAL API
            </h4>
            <ul className="space-y-2 text-xs font-bold">
              <li>
                <a href="http://localhost:8000/docs" target="_blank" rel="noreferrer" className="hover:text-[#ffe17c]">
                  FastAPI Swagger API
                </a>
              </li>
              <li>
                <span className="text-emerald-400 font-mono text-[11px]">Backend Port: 8000 (Operational)</span>
              </li>
              <li>
                <span className="text-[#ffe17c] font-mono text-[11px]">WebSocket: ws://localhost:8000/ws</span>
              </li>
              <li>
                <span className="text-slate-400 text-[11px]">Classification: TLP:CLEAR // RESTRICTED</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 Nexus SOC & AI-NIDS Autonomous Defense Platform. All rights reserved.</p>
          <p className="font-mono text-[#b7c6c2]">Built with Neo-Brutalist Architecture & High-Contrast 2px Precision.</p>
        </div>
      </footer>
    </div>
  );
};
