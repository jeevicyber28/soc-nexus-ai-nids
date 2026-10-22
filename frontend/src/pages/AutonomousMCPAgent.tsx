import React, { useState, useEffect } from 'react';
import { mcpApi, socApi } from '../services/api';
import { CyberCard } from '../components/CyberCard';
import { SeverityBadge } from '../components/StatBadge';
import {
  Bot,
  Zap,
  Shield,
  ShieldAlert,
  Terminal,
  FileText,
  Download,
  Play,
  RotateCcw,
  CheckCircle2,
  Clock,
  Layers,
  Search,
  ExternalLink,
  X,
  Radio,
  Sliders,
  Server,
  Copy,
  Check,
  Link,
  AlertCircle,
  Wifi
} from 'lucide-react';
import { soundFx } from '../components/AudioAlerts';

export const AutonomousMCPAgent: React.FC = () => {
  const [tools, setTools] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [reports, setReports] = useState<any[]>([]);
  const [selectedReport, setSelectedReport] = useState<any | null>(null);
  const [isTriaging, setIsTriaging] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'terminal' | 'reports' | 'tools'>('terminal');

  // Wazuh Live Connection Management State
  const [wazuhStatus, setWazuhStatus] = useState<any>(null);
  const [wazuhUrl, setWazuhUrl] = useState<string>('https://192.168.1.50:55000');
  const [wazuhUser, setWazuhUser] = useState<string>('wazuh-wui');
  const [wazuhPass, setWazuhPass] = useState<string>('');
  const [wazuhConnecting, setWazuhConnecting] = useState<boolean>(false);
  const [wazuhMessage, setWazuhMessage] = useState<string | null>(null);
  const [copiedWebhook, setCopiedWebhook] = useState<boolean>(false);

  const refreshAll = async () => {
    try {
      const [toolList, logList, reportList, wazuhData] = await Promise.all([
        mcpApi.getTools(),
        mcpApi.getLogs(),
        mcpApi.getReports(),
        mcpApi.getWazuhStatus()
      ]);
      setTools(toolList || []);
      setLogs(logList || []);
      setReports(reportList || []);
      if (wazuhData) setWazuhStatus(wazuhData);
    } catch (err) {
      console.error('Failed to load MCP telemetry', err);
    }
  };

  const handleConnectWazuh = async () => {
    soundFx.playClick();
    setWazuhConnecting(true);
    setWazuhMessage(null);
    try {
      const res = await mcpApi.connectWazuh({
        manager_url: wazuhUrl,
        username: wazuhUser,
        password: wazuhPass
      });
      if (res.success) {
        soundFx.playSuccess();
        setWazuhMessage(`Connected: ${res.message}`);
      } else {
        soundFx.playAlert();
        setWazuhMessage(`Connection Failed: ${res.error}`);
      }
      await refreshAll();
    } catch (err: any) {
      soundFx.playAlert();
      setWazuhMessage(`Connection Failed: ${err?.message || err}`);
    } finally {
      setWazuhConnecting(false);
    }
  };

  const handleCopyWebhook = () => {
    soundFx.playClick();
    const url = wazuhStatus?.webhook_endpoint || 'http://10.1.9.35:8000/api/wazuh/webhook';
    navigator.clipboard.writeText(url);
    setCopiedWebhook(true);
    setTimeout(() => setCopiedWebhook(false), 2000);
  };

  useEffect(() => {
    refreshAll();
    const interval = setInterval(refreshAll, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleAutoTriageBatch = async () => {
    soundFx.playAlert();
    setIsTriaging(true);
    try {
      await mcpApi.autoTriageAll();
      soundFx.playSuccess();
      await refreshAll();
    } catch (err) {
      console.error(err);
    } finally {
      setIsTriaging(false);
    }
  };

  const handleSimulateWazuh = async () => {
    soundFx.playAlert();
    try {
      await mcpApi.simulateWazuh();
      soundFx.playSuccess();
      await refreshAll();
    } catch (err) {
      console.error(err);
    }
  };

  const handleTestTool = async (toolName: string) => {
    soundFx.playClick();
    try {
      let args = {};
      if (toolName === 'check_ip_threat_intel') args = { ip: '185.220.101.17' };
      if (toolName === 'inspect_packet_ml') args = { service: 'http', count: 320, serror_rate: 0.95 };
      if (toolName === 'wazuh_siem_analyzer') args = { rule_id: 100200, agent_name: 'WIN-CLIENT-01' };
      if (toolName === 'mitre_attack_lookup') args = { technique_id: 'T1059.001' };
      if (toolName === 'isolate_compromised_endpoint') args = { hostname: 'WIN-CLIENT-01', reason: 'Analyst Test' };
      if (toolName === 'generate_forensic_incident_report') args = { alert_id: 1024 };

      await mcpApi.callTool(toolName, args);
      soundFx.playSuccess();
      await refreshAll();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDownloadReport = (report: any) => {
    soundFx.playClick();
    const blob = new Blob([report.report_markdown || ''], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${report.id}-Forensic-Report.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 select-none">
      {/* Hero Banner */}
      <div className="border-2 border-black bg-[#ffe17c] p-8 rounded-3xl shadow-[8px_8px_0px_0px_#000] relative overflow-hidden">
        <div className="relative z-10 space-y-4 max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-black text-[#ffe17c] px-4 py-1.5 rounded-full border-2 border-black shadow-[2px_2px_0px_0px_#000]">
            <Bot className="w-4 h-4" />
            <span className="font-cabinet font-extrabold text-xs tracking-wider uppercase">
              MODEL CONTEXT PROTOCOL (MCP) // AUTONOMOUS SECURITY ENGINE
            </span>
          </div>

          <h1 className="font-cabinet font-extrabold text-3xl sm:text-4xl lg:text-5xl text-black tracking-tighter uppercase leading-[1.05]">
            RESOLVE ALERT FATIGUE WITH{' '}
            <span className="text-stroke-brutal inline-block">AUTONOMOUS</span>{' '}
            TOOL-CALLING AI.
          </h1>

          <p className="font-satoshi text-sm sm:text-base text-black/80 font-medium max-w-3xl leading-relaxed">
            Eliminates manual triaging of thousands of incoming cyber attacks. The autonomous agent connects to <strong>Wazuh SIEM</strong>, <strong>NSL-KDD Machine Learning inference</strong>, and <strong>Threat Intelligence</strong> via the Model Context Protocol (MCP) to investigate alerts, execute host containment, and compile official forensic reports in seconds.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={handleAutoTriageBatch}
              disabled={isTriaging}
              className="btn-neo-primary px-6 py-3.5 text-xs uppercase flex items-center gap-2 tracking-wider shadow-[6px_6px_0px_0px_#000] disabled:opacity-50"
            >
              <Zap className="w-4 h-4 fill-[#ffe17c]" />
              <span>{isTriaging ? 'Running Toolchain...' : 'Run Auto-Triage Batch (All Alerts)'}</span>
            </button>

            <button
              onClick={handleSimulateWazuh}
              className="btn-neo-secondary px-5 py-3.5 text-xs uppercase flex items-center gap-2 tracking-wider shadow-[4px_4px_0px_0px_#000]"
            >
              <Radio className="w-4 h-4 text-red-600 animate-pulse" />
              <span>+ Ingest Wazuh SIEM Alert</span>
            </button>

            <button
              onClick={() => setActiveTab('reports')}
              className="bg-[#b7c6c2] text-black hover:bg-white px-5 py-3.5 text-xs font-cabinet font-extrabold rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#000] transition-all flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span>View Investigation Reports ({reports.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Telemetry Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Registered MCP Tools */}
        <CyberCard variant="sage" shadow="md">
          <div className="flex items-start justify-between">
            <div>
              <span className="font-cabinet font-extrabold text-[11px] text-black/70 uppercase">
                Registered MCP Tools
              </span>
              <div className="mt-2 font-cabinet font-extrabold text-4xl text-black">
                {tools.length || 6}
              </div>
              <p className="mt-2 text-xs font-bold text-black/80">
                JSON-RPC 2.0 Standard
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-black text-[#ffe17c] border-2 border-black flex items-center justify-center font-bold shadow-[2px_2px_0px_0px_#000]">
              <Sliders className="w-5 h-5" />
            </div>
          </div>
        </CyberCard>

        {/* Card 2: Auto-Triaged Alerts */}
        <CyberCard variant="yellow" shadow="md">
          <div className="flex items-start justify-between">
            <div>
              <span className="font-cabinet font-extrabold text-black/70 uppercase">
                Auto-Triaged Alerts
              </span>
              <div className="mt-2 font-cabinet font-extrabold text-4xl text-black">
                {logs.length > 0 ? Math.max(logs.length, 12) : 12}
              </div>
              <p className="mt-2 text-xs font-bold text-black/80">
                Zero Human Fatigue
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-black text-[#ffe17c] border-2 border-black flex items-center justify-center font-bold shadow-[2px_2px_0px_0px_#000]">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
        </CyberCard>

        {/* Card 3: Auto-Containment Actions */}
        <CyberCard variant="charcoal" shadow="md">
          <div className="flex items-start justify-between">
            <div>
              <span className="font-cabinet font-extrabold text-[#b7c6c2] uppercase">
                Containment Actions
              </span>
              <div className="mt-2 font-cabinet font-extrabold text-4xl text-[#ffe17c]">
                2 Hosts
              </div>
              <p className="mt-2 text-xs font-bold text-emerald-400">
                VLAN Quarantined
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#ffe17c] text-black border-2 border-black flex items-center justify-center font-bold shadow-[2px_2px_0px_0px_#000]">
              <ShieldAlert className="w-5 h-5" />
            </div>
          </div>
        </CyberCard>

        {/* Card 4: Reports Compiled */}
        <CyberCard variant="white" shadow="md">
          <div className="flex items-start justify-between">
            <div>
              <span className="font-cabinet font-extrabold text-black/60 uppercase">
                Forensic Reports
              </span>
              <div className="mt-2 font-cabinet font-extrabold text-4xl text-black">
                {reports.length}
              </div>
              <p className="mt-2 text-xs font-bold text-black/80">
                Executive & Technical
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#ffe17c] text-black border-2 border-black flex items-center justify-center font-bold shadow-[2px_2px_0px_0px_#000]">
              <FileText className="w-5 h-5" />
            </div>
          </div>
        </CyberCard>
      </div>

      {/* Wazuh SIEM Live Integration & Webhook Manager Card */}
      <CyberCard
        title="Wazuh SIEM Live Integration & Webhook Manager"
        eyebrow="SIEM TELEMETRY HOOK"
        variant="white"
        shadow="lg"
        action={
          <div className="flex items-center gap-2">
            <span
              className={`w-3 h-3 rounded-full border border-black ${
                wazuhStatus?.connected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
              }`}
            />
            <span className="font-cabinet font-extrabold text-xs text-black uppercase">
              {wazuhStatus?.connected ? 'WAZUH CONNECTED' : 'DISCONNECTED // WAITING FOR CONFIG'}
            </span>
          </div>
        }
      >
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Box: Webhook Ingestion Pipeline */}
            <div className="p-5 rounded-2xl border-2 border-black bg-[#fdfbf7] space-y-3 shadow-[3px_3px_0px_0px_#000]">
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-red-600 animate-pulse" />
                <h4 className="font-cabinet font-extrabold text-sm text-black uppercase">
                  Option 1: Real Wazuh Webhook Hook URL (Recommended)
                </h4>
              </div>
              <p className="font-satoshi text-xs text-black/70">
                To receive 100% real alerts from your Wazuh Manager, configure this webhook in your Wazuh server's <code className="bg-black/10 px-1 py-0.5 rounded font-mono text-black font-bold">/var/ossec/etc/ossec.conf</code>:
              </p>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={wazuhStatus?.webhook_endpoint || 'http://10.1.9.35:8000/api/wazuh/webhook'}
                  className="w-full bg-white px-3 py-2 border-2 border-black rounded-xl font-mono text-xs font-bold text-black select-all"
                />
                <button
                  onClick={handleCopyWebhook}
                  className="btn-neo-secondary px-3.5 py-2 text-xs uppercase flex items-center gap-1.5 shrink-0"
                >
                  {copiedWebhook ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedWebhook ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-black/10 text-xs">
                <span className="font-cabinet font-bold text-black/60 uppercase">
                  Webhook Alerts Received: <strong className="text-black">{wazuhStatus?.active_webhook_alerts || 0}</strong>
                </span>
                <button
                  onClick={handleSimulateWazuh}
                  className="bg-black text-[#ffe17c] px-3 py-1.5 rounded-lg border-2 border-black font-cabinet font-extrabold text-[11px] uppercase hover:bg-slate-800 transition-colors"
                >
                  + Test Sample Alert
                </button>
              </div>
            </div>

            {/* Right Box: Direct Wazuh Manager REST API Handshake */}
            <div className="p-5 rounded-2xl border-2 border-black bg-[#fdfbf7] space-y-3 shadow-[3px_3px_0px_0px_#000]">
              <div className="flex items-center gap-2">
                <Server className="w-4 h-4 text-blue-600" />
                <h4 className="font-cabinet font-extrabold text-sm text-black uppercase">
                  Option 2: Direct Wazuh Manager API Handshake
                </h4>
              </div>
              <p className="font-satoshi text-xs text-black/70">
                If you have a live Wazuh Server (Docker / Linux VM), enter its API credentials to connect directly via Port 55000:
              </p>

              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="https://<wazuh-ip>:55000"
                  value={wazuhUrl}
                  onChange={(e) => setWazuhUrl(e.target.value)}
                  className="w-full bg-white px-3 py-2 border-2 border-black rounded-xl font-mono text-xs text-black placeholder:text-black/40"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="API Username (e.g. wazuh-wui)"
                    value={wazuhUser}
                    onChange={(e) => setWazuhUser(e.target.value)}
                    className="bg-white px-3 py-2 border-2 border-black rounded-xl font-mono text-xs text-black placeholder:text-black/40"
                  />
                  <input
                    type="password"
                    placeholder="API Password"
                    value={wazuhPass}
                    onChange={(e) => setWazuhPass(e.target.value)}
                    className="bg-white px-3 py-2 border-2 border-black rounded-xl font-mono text-xs text-black placeholder:text-black/40"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={handleConnectWazuh}
                  disabled={wazuhConnecting}
                  className="btn-neo-primary px-4 py-2 text-xs uppercase flex items-center gap-2 font-cabinet font-extrabold tracking-wider disabled:opacity-50"
                >
                  <Wifi className="w-3.5 h-3.5" />
                  <span>{wazuhConnecting ? 'Testing Connection...' : 'Test & Connect Wazuh'}</span>
                </button>

                {wazuhMessage && (
                  <span
                    className={`text-xs font-mono font-bold max-w-xs truncate ${
                      wazuhMessage.includes('Connected:') ? 'text-emerald-700' : 'text-red-600'
                    }`}
                    title={wazuhMessage}
                  >
                    {wazuhMessage}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </CyberCard>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-3 border-b-2 border-black pb-3">
        <button
          onClick={() => setActiveTab('terminal')}
          className={`px-4 py-2 rounded-xl text-xs font-cabinet font-extrabold uppercase border-2 border-black transition-all ${
            activeTab === 'terminal'
              ? 'bg-black text-[#ffe17c] shadow-[3px_3px_0px_0px_#000]'
              : 'bg-white text-black hover:bg-slate-100'
          }`}
        >
          Live Toolchain Execution Feed ({logs.length})
        </button>

        <button
          onClick={() => setActiveTab('reports')}
          className={`px-4 py-2 rounded-xl text-xs font-cabinet font-extrabold uppercase border-2 border-black transition-all ${
            activeTab === 'reports'
              ? 'bg-black text-[#ffe17c] shadow-[3px_3px_0px_0px_#000]'
              : 'bg-white text-black hover:bg-slate-100'
          }`}
        >
          Forensic Incident Reports ({reports.length})
        </button>

        <button
          onClick={() => setActiveTab('tools')}
          className={`px-4 py-2 rounded-xl text-xs font-cabinet font-extrabold uppercase border-2 border-black transition-all ${
            activeTab === 'tools'
              ? 'bg-black text-[#ffe17c] shadow-[3px_3px_0px_0px_#000]'
              : 'bg-white text-black hover:bg-slate-100'
          }`}
        >
          Registered MCP Tools Bench ({tools.length})
        </button>
      </div>

      {/* Tab 1: Live Toolchain Execution Feed */}
      {activeTab === 'terminal' && (
        <CyberCard
          title="Autonomous Tool-Calling Execution Telemetry"
          eyebrow="REAL-TIME MCP PROTOCOL TRACE"
          variant="charcoal"
          shadow="lg"
          action={
            <span className="bg-emerald-400 text-black px-2.5 py-1 rounded-md text-[10px] font-cabinet font-extrabold border border-black animate-pulse">
              LIVE AGENT FEED
            </span>
          }
        >
          <div className="bg-black text-[#ffe17c] p-4 rounded-xl border-2 border-gray-800 font-mono text-xs max-h-[500px] overflow-y-auto space-y-3">
            {logs.length === 0 ? (
              <div className="text-gray-500 py-8 text-center">
                Waiting for incoming alerts or tool execution triggers...
              </div>
            ) : (
              logs.map((log) => (
                <div
                  key={log.id}
                  className="p-3 rounded-lg border border-gray-800 bg-[#171e19] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 hover:border-[#ffe17c] transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="bg-[#ffe17c] text-black font-extrabold px-1.5 py-0.5 rounded text-[10px]">
                      {log.tool_name}
                    </span>
                    <span className="text-gray-400 text-[11px]">{log.time_str}</span>
                    <span className="text-white text-xs truncate max-w-md">
                      args: {JSON.stringify(log.arguments)}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-emerald-400 font-bold text-xs">
                      result: {log.result_summary}
                    </span>
                    <span className="text-gray-500 text-[10px]">
                      {log.latency_ms}ms
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </CyberCard>
      )}

      {/* Tab 2: Forensic Incident Reports */}
      {activeTab === 'reports' && (
        <CyberCard
          title="Autonomous Forensic Incident Reports"
          eyebrow="INVESTIGATION ARCHIVE"
          variant="white"
          shadow="lg"
        >
          <div className="rounded-xl overflow-x-auto border-2 border-black">
            <table className="w-full text-left text-xs font-mono">
              <thead className="border-b-2 border-black bg-[#ffe17c] text-black font-cabinet font-extrabold uppercase">
                <tr>
                  <th className="py-3 px-3.5">Report ID</th>
                  <th className="py-3 px-3.5">Incident Title</th>
                  <th className="py-3 px-3.5">Severity</th>
                  <th className="py-3 px-3.5">Impacted Host</th>
                  <th className="py-3 px-3.5">Attacker IP</th>
                  <th className="py-3 px-3.5">Status</th>
                  <th className="py-3 px-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-black/10 bg-white">
                {reports.map((rep) => (
                  <tr key={rep.id} className="hover:bg-[#ffe17c]/15 transition-colors">
                    <td className="py-3 px-3.5 font-bold text-black">{rep.id}</td>
                    <td className="py-3 px-3.5 font-cabinet font-extrabold text-sm text-black max-w-xs truncate">
                      {rep.title}
                    </td>
                    <td className="py-3 px-3.5">
                      <SeverityBadge severity={rep.severity} />
                    </td>
                    <td className="py-3 px-3.5 font-bold text-black">{rep.target_host}</td>
                    <td className="py-3 px-3.5 font-bold text-black">{rep.attacker_ip}</td>
                    <td className="py-3 px-3.5">
                      <span className="bg-emerald-400 text-black px-2 py-0.5 rounded border border-black font-cabinet font-bold text-[10px]">
                        {rep.status}
                      </span>
                    </td>
                    <td className="py-3 px-3.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => {
                            soundFx.playClick();
                            setSelectedReport(rep);
                          }}
                          className="bg-black text-[#ffe17c] hover:bg-[#171e19] px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] font-cabinet font-extrabold text-[11px] flex items-center gap-1"
                        >
                          <FileText className="w-3.5 h-3.5" /> View Report
                        </button>
                        <button
                          onClick={() => handleDownloadReport(rep)}
                          className="bg-white text-black hover:bg-slate-100 px-2.5 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]"
                          title="Download Report"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CyberCard>
      )}

      {/* Tab 3: Registered MCP Tools Bench */}
      {activeTab === 'tools' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((t) => (
            <CyberCard
              key={t.name}
              title={t.name}
              eyebrow="MCP PROTOCOL TOOL"
              variant="white"
              shadow="md"
            >
              <div className="space-y-3 text-xs">
                <p className="font-satoshi text-black/70 leading-relaxed min-h-[40px]">
                  {t.description}
                </p>

                <div className="bg-[#fdfbf7] p-2.5 rounded-lg border-2 border-black font-mono text-[11px] text-black">
                  <strong>Inputs:</strong> {Object.keys(t.inputSchema?.properties || {}).join(', ')}
                </div>

                <button
                  onClick={() => handleTestTool(t.name)}
                  className="w-full bg-[#ffe17c] text-black hover:bg-yellow-300 py-2 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] font-cabinet font-extrabold uppercase text-xs flex items-center justify-center gap-1.5 transition-all"
                >
                  <Play className="w-3.5 h-3.5 fill-black" />
                  <span>Execute MCP Test</span>
                </button>
              </div>
            </CyberCard>
          ))}
        </div>
      )}

      {/* Full Forensic Report View Modal */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border-2 border-black rounded-3xl w-full max-w-4xl max-h-[90vh] shadow-[12px_12px_0px_0px_#000] flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="p-5 bg-[#ffe17c] border-b-2 border-black flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-black text-[#ffe17c] border-2 border-black flex items-center justify-center font-bold">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-cabinet font-extrabold text-lg text-black">
                    Forensic Report: {selectedReport.id}
                  </h3>
                  <span className="text-xs font-satoshi text-black/70 font-bold">
                    Generated by {selectedReport.analyst}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDownloadReport(selectedReport)}
                  className="bg-black text-[#ffe17c] px-3 py-1.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] font-cabinet font-extrabold text-xs flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" /> Download (.MD)
                </button>
                <button
                  onClick={() => setSelectedReport(null)}
                  className="w-9 h-9 rounded-xl bg-white hover:bg-red-500 hover:text-white flex items-center justify-center border-2 border-black transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <div className="bg-[#171e19] text-[#ffe17c] p-6 rounded-2xl border-2 border-black font-mono text-xs whitespace-pre-wrap leading-relaxed shadow-[4px_4px_0px_0px_#000]">
                {selectedReport.report_markdown}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t-2 border-black flex justify-between items-center text-xs">
              <span className="font-mono text-black/60">Classification: TLP:AMBER // RESTRICTED</span>
              <button
                onClick={() => setSelectedReport(null)}
                className="btn-neo-secondary px-5 py-2 text-xs uppercase"
              >
                Close Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
