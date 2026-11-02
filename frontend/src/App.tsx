import React, { useState, useEffect, useRef } from 'react';
import {
  OverviewMetrics,
  Alert,
  Endpoint,
  Incident,
  MitreTechniqueItem,
  TrafficPacket,
  AlertStatus
} from './types';
import { socApi } from './services/api';
import { TrafficStreamClient } from './services/websocket';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { ArrowRight } from 'lucide-react';
import { soundFx } from './components/AudioAlerts';
import { DashboardHub } from './pages/DashboardHub';
import { LiveTrafficStream } from './pages/LiveTrafficStream';
import { DetectionTestBench } from './pages/DetectionTestBench';
import { AlertsTriage } from './pages/AlertsTriage';
import { IncidentResponse } from './pages/IncidentResponse';
import { MitreMatrix } from './pages/MitreMatrix';
import { ThreatIntelligence } from './pages/ThreatIntelligence';
import { EndpointsForensics } from './pages/EndpointsForensics';
import { MLModelMetrics } from './pages/MLModelMetrics';
import { SOCCopilot } from './pages/SOCCopilot';
import { ExecutiveReports } from './pages/ExecutiveReports';
import { NIDSDashboard } from './pages/NIDSDashboard';
import { TrafficLogs } from './pages/TrafficLogs';
import { TrafficAnalytics } from './pages/TrafficAnalytics';
import { NeoBrutalistLanding } from './pages/NeoBrutalistLanding';
import { AutonomousMCPAgent } from './pages/AutonomousMCPAgent';
import { SparkleNetworkCursor } from './components/SparkleNetworkCursor';

interface AttackPopupData {
  id?: number | string;
  title: string;
  attack_type: string;
  src_ip: string;
  dst_ip: string;
  dst_port: number | string;
  confidence: number | string;
  mitre_technique?: string;
  timestamp?: string;
  severity?: string;
}

export function App() {
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [cursorFxEnabled, setCursorFxEnabled] = useState<boolean>(true);
  const [wsConnected, setWsConnected] = useState<boolean>(false);
  const [isStreaming, setIsStreaming] = useState<boolean>(true);
  const [activeAttackPopup, setActiveAttackPopup] = useState<AttackPopupData | null>(null);
  const popupTimerRef = useRef<any>(null);
  const lastAlertCountRef = useRef<number>(0);
  const isFirstLoadRef = useRef<boolean>(true);
  const lastPopupTimeRef = useRef<number>(0);

  // Clean throttled alert popup trigger (prevents startup spam & alert fatigue)
  const triggerAttackAlert = (popupData: AttackPopupData) => {
    const now = Date.now();
    // 6-second cooldown so burst packets only play one crisp siren & popup
    if (now - lastPopupTimeRef.current < 6000) {
      return;
    }
    lastPopupTimeRef.current = now;
    setActiveAttackPopup(popupData);
    soundFx.playAlert();
    if (popupTimerRef.current) clearTimeout(popupTimerRef.current);
    popupTimerRef.current = setTimeout(() => {
      setActiveAttackPopup(null);
    }, 12000); // 12 seconds auto-dismiss
  };

  const [packets, setPackets] = useState<TrafficPacket[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [endpoints, setEndpoints] = useState<Endpoint[]>([]);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [mitreMatrix, setMitreMatrix] = useState<MitreTechniqueItem[]>([]);
  const [metrics, setMetrics] = useState<OverviewMetrics>({
    threat_score: 82,
    defcon_level: 'DEFCON 2 (Elevated Attack)',
    packets_inspected: 52140,
    attacks_detected: 14612,
    critical_alerts: 2,
    high_alerts: 2,
    open_alerts: 3,
    investigating_alerts: 1,
    contained_alerts: 1,
    active_incidents: 1,
    recent_alerts: [],
    endpoints_monitored: 3,
    mitre_tactics_count: 6,
    system_status: 'Online (Autonomous Defense Engaged)'
  });

  // Fetch telemetry & auto-trigger alert popup on fresh incoming alert
  const refreshState = () => {
    socApi.getOverview().then((m) => setMetrics(m));
    socApi.getAlerts().then((a) => {
      setAlerts(a);
      if (a && a.length > 0) {
        if (isFirstLoadRef.current) {
          isFirstLoadRef.current = false;
          lastAlertCountRef.current = a.length;
        } else if (a.length > lastAlertCountRef.current) {
          // New alert detected from friend's attack or honeypot!
          lastAlertCountRef.current = a.length;
          const newestAlert = a[0];
          triggerAttackAlert({
            id: newestAlert.id,
            title: newestAlert.title,
            attack_type: newestAlert.title,
            src_ip: newestAlert.sourceIp || '10.20.30.212',
            dst_ip: newestAlert.destinationIp || '10.20.28.242',
            dst_port: newestAlert.process || 'tcp/80',
            confidence: newestAlert.confidence || 99.4,
            mitre_technique: newestAlert.techniqueId || 'T1499.002',
            severity: newestAlert.severity || 'Critical'
          });
        }
      }
    });
    socApi.getEndpoints().then((e) => setEndpoints(e));
    socApi.getIncidents().then((i) => setIncidents(i));
    socApi.getMitreMatrix().then((mat) => setMitreMatrix(mat));
  };

  useEffect(() => {
    refreshState();
    // Fast polling every 2.5s for instant live demo response
    const interval = setInterval(refreshState, 2500);
    return () => clearInterval(interval);
  }, []);

  // Connect live WebSocket stream
  useEffect(() => {
    const wsClient = new TrafficStreamClient();

    const unsubStatus = wsClient.onStatusChange((connected) => {
      setWsConnected(connected);
    });

    const unsubMsg = wsClient.onMessage((pkt) => {
      if (!isStreaming) return;
      setPackets((prev) => [pkt, ...prev.slice(0, 99)]);
      if (pkt.verdict === 'ATTACK') {
        triggerAttackAlert({
          id: pkt.id,
          title: pkt.attack_type,
          attack_type: pkt.attack_type,
          src_ip: pkt.src_ip,
          dst_ip: pkt.dst_ip,
          dst_port: pkt.dst_port,
          confidence: pkt.confidence,
          mitre_technique: pkt.mitre_technique,
          severity: pkt.severity
        });
      }
      setMetrics((prev) => ({
        ...prev,
        packets_inspected: prev.packets_inspected + 1,
        attacks_detected: pkt.verdict === 'ATTACK' ? prev.attacks_detected + 1 : prev.attacks_detected
      }));
    });

    wsClient.connect();

    return () => {
      unsubStatus();
      unsubMsg();
      wsClient.disconnect();
    };
  }, [isStreaming]);

  // Handle Playbook Containment
  const handleSelectPlaybook = (alert: Alert) => {
    setActiveTab('response');
  };

  const handleAlertStatusChange = async (alertId: number, status: AlertStatus) => {
    await socApi.updateAlertStatus(alertId, status);
    setAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, status } : a))
    );
    socApi.getOverview().then((m) => setMetrics(m));
  };

  const handleSimulateBurst = async (type: string = 'DoS') => {
    // Immediately show live intrusion alert popup for test/demo
    setActiveAttackPopup({
      title: `${type} Intrusion Surge`,
      attack_type: `${type} (Adversary Simulation)`,
      src_ip: '10.20.30.212',
      dst_ip: '10.20.28.242',
      dst_port: 80,
      confidence: 99.4,
      mitre_technique: 'T1499.002',
      severity: 'Critical'
    });
    soundFx.playAlert();
    await socApi.simulateBurst(type, 12);
    refreshState();
  };

  const handleToggleIsolation = async (hostname: string) => {
    await socApi.approveResponse('INC-2026-0042', 'Isolate Endpoint', hostname);
    refreshState();
  };

  const openAlertsCount = alerts.filter((a) => a.status === 'Open').length;

  const renderAttackPopup = () => (
    activeAttackPopup && (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in pointer-events-auto">
        <div className="bg-[#ff2b2b] text-white p-6 rounded-2xl border-4 border-black shadow-[10px_10px_0px_0px_#000] max-w-lg w-full">
          {/* Header */}
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-white animate-ping" />
              <span className="font-cabinet font-black text-sm uppercase tracking-wider text-black bg-[#ffe17c] px-3 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                🚨 LIVE INTRUSION DETECTED!
              </span>
            </div>
            <button
              onClick={() => setActiveAttackPopup(null)}
              className="bg-black text-white hover:bg-zinc-800 rounded-lg px-3 py-1 text-xs font-mono font-bold border-2 border-black shadow-[2px_2px_0px_0px_#000] cursor-pointer"
            >
              ✕ CLOSE
            </button>
          </div>

          {/* Alert Body Details */}
          <div className="bg-black/95 p-4 rounded-xl border-2 border-black mb-4 font-mono text-xs space-y-2 text-left">
            <div className="flex items-start justify-between border-b border-zinc-800 pb-2">
              <strong className="text-zinc-400">ATTACK VECTOR:</strong>
              <span className="text-[#ffe17c] font-black text-sm text-right">{activeAttackPopup.attack_type}</span>
            </div>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
              <strong className="text-zinc-400">ADVERSARY (ATTACKER):</strong>
              <span className="text-red-400 font-bold text-sm bg-red-950/70 px-2 py-0.5 rounded border border-red-500/50">
                {activeAttackPopup.src_ip}
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
              <strong className="text-zinc-400">TARGET HOST:</strong>
              <span className="text-emerald-400 font-bold">{activeAttackPopup.dst_ip}:{activeAttackPopup.dst_port}</span>
            </div>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
              <strong className="text-zinc-400">AI VERDICT:</strong>
              <span className="text-emerald-300 font-bold">Random Forest ({activeAttackPopup.confidence}% Confidence)</span>
            </div>
            {activeAttackPopup.mitre_technique && (
              <div className="flex items-center justify-between">
                <strong className="text-zinc-400">MITRE TECHNIQUE:</strong>
                <span className="text-purple-300 font-bold">{activeAttackPopup.mitre_technique}</span>
              </div>
            )}
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-between gap-3 font-cabinet font-extrabold text-xs">
            <span className="text-black bg-[#ffe17c] px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] uppercase">
              ⚡ DEFCON 1 ESCALATION
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => soundFx.playAlert()}
                className="bg-black/80 hover:bg-black text-white px-3 py-1.5 rounded-lg border-2 border-black text-xs font-mono font-bold cursor-pointer"
                title="Play Siren Sound"
              >
                🔊 SIREN
              </button>
              <button
                onClick={() => {
                  setActiveTab('traffic');
                  setActiveAttackPopup(null);
                }}
                className="text-black bg-white hover:bg-zinc-100 px-4 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] cursor-pointer font-black"
              >
                VIEW LIVE STREAM →
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  );

  if (activeTab === 'landing') {
    return (
      <div className="min-h-screen bg-[#ffe17c] text-black relative">
        {/* Interactive Sparkle Network Cursor FX */}
        <SparkleNetworkCursor enabled={cursorFxEnabled} />

        {/* Real-Time Cyber Intrusion Live Popup */}
        {renderAttackPopup()}

        <NeoBrutalistLanding
          onNavigate={(tabId) => setActiveTab(tabId)}
          onSimulateBurst={() => handleSimulateBurst('DoS')}
        />

        {/* Floating Quick-Dock Button to jump into live SOC / AI-NIDS Console */}
        <div className="fixed bottom-6 right-6 z-50">
          <button
            onClick={() => {
              soundFx.playClick();
              setActiveTab('nids-dashboard');
            }}
            className="btn-neo-primary px-5 py-3 text-xs uppercase flex items-center gap-2.5 tracking-wider shadow-brutal-8"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span>Open SOC & NIDS Console</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen stage-3d flex flex-col text-slate-900 relative">
      {/* Interactive Sparkle Network Cursor FX */}
      <SparkleNetworkCursor enabled={cursorFxEnabled} />

      {/* Tactical Top Bar */}
      <Header
        threatScore={metrics.threat_score}
        defconLevel={metrics.defcon_level}
        packetsInspected={metrics.packets_inspected}
        wsConnected={wsConnected}
        onSimulateBurst={() => handleSimulateBurst('DoS')}
        activeAlertsCount={openAlertsCount}
        cursorFxEnabled={cursorFxEnabled}
        onToggleCursorFx={() => setCursorFxEnabled(!cursorFxEnabled)}
        onNavigate={(tabId) => setActiveTab(tabId)}
        activeTab={activeTab}
      />

      {/* Real-Time Cyber Intrusion Live Popup */}
      {renderAttackPopup()}

      <div className="flex-1 flex overflow-hidden relative z-10">
        {/* Tactical Navigation Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={(tabId) => setActiveTab(tabId)}
          openAlertsCount={openAlertsCount}
        />

        {/* Dynamic Main Workspace */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          {activeTab === 'nids-dashboard' && (
            <NIDSDashboard
              packets={packets}
              onNavigate={(tabId) => setActiveTab(tabId)}
              onSimulateBurst={() => handleSimulateBurst('DoS')}
            />
          )}

          {activeTab === 'mcp-agent' && <AutonomousMCPAgent />}

          {activeTab === 'traffic' && (
            <LiveTrafficStream
              packets={packets}
              isStreaming={isStreaming}
              onToggleStream={() => setIsStreaming(!isStreaming)}
              onInjectBurst={handleSimulateBurst}
            />
          )}

          {activeTab === 'detection' && <DetectionTestBench />}

          {activeTab === 'traffic-logs' && <TrafficLogs />}

          {activeTab === 'analytics' && <TrafficAnalytics />}

          {activeTab === 'metrics' && <MLModelMetrics />}

          {activeTab === 'hub' && (
            <DashboardHub
              metrics={{ ...metrics, recent_alerts: alerts }}
              onNavigate={(tabId) => setActiveTab(tabId)}
              onQuickContain={handleSelectPlaybook}
            />
          )}

          {activeTab === 'alerts' && (
            <AlertsTriage
              alerts={alerts}
              onAlertStatusChange={handleAlertStatusChange}
              onSelectPlaybook={handleSelectPlaybook}
            />
          )}

          {activeTab === 'response' && (
            <IncidentResponse
              incidents={incidents}
              endpoints={endpoints}
              onPlaybookExecuted={refreshState}
            />
          )}

          {activeTab === 'mitre' && (
            <MitreMatrix
              matrix={mitreMatrix}
              onSelectAlert={() => setActiveTab('alerts')}
            />
          )}

          {activeTab === 'threat' && <ThreatIntelligence />}

          {activeTab === 'endpoints' && (
            <EndpointsForensics
              endpoints={endpoints}
              onToggleIsolation={handleToggleIsolation}
            />
          )}

          {activeTab === 'copilot' && <SOCCopilot />}

          {activeTab === 'reports' && <ExecutiveReports />}
        </main>
      </div>
    </div>
  );
}

export default App;
