import React, { useState } from 'react';
import { Incident, Endpoint } from '../types';
import { CyberCard } from '../components/CyberCard';
import { SeverityBadge, StatusBadge } from '../components/StatBadge';
import { socApi } from '../services/api';
import {
  ShieldAlert,
  Lock,
  Terminal,
  Play,
  Zap,
  UserX,
  Server
} from 'lucide-react';
import { soundFx } from '../components/AudioAlerts';

interface IncidentResponseProps {
  incidents: Incident[];
  endpoints: Endpoint[];
  onPlaybookExecuted: () => void;
}

export const IncidentResponse: React.FC<IncidentResponseProps> = ({
  incidents,
  endpoints,
  onPlaybookExecuted
}) => {
  const currentIncident = incidents[0] || {
    id: 'INC-2026-0042',
    title: 'Multi-Stage Cobalt Strike C2 Breach & SYN Flood',
    severity: 'Critical',
    status: 'Investigating',
    createdAt: new Date().toISOString(),
    affectedHosts: ['WIN-CLIENT-01', 'EDGE-FW-01'],
    relatedAlertIds: [1024, 1023, 1022, 1021],
    assignedAnalyst: 'Senior SOC Analyst',
    responseApproved: false,
    responseAction: 'Isolate WIN-CLIENT-01 & Null-route 185.220.101.17',
    containmentLog: []
  };

  const [activePlaybook, setActivePlaybook] = useState<string>('Isolate Endpoint');
  const [targetAsset, setTargetAsset] = useState<string>('WIN-CLIENT-01');
  const [analystName, setAnalystName] = useState<string>('Security Analyst');
  const [executing, setExecuting] = useState(false);
  const [executionLogs, setExecutionLogs] = useState<string[]>([
    `[INIT] Incident ${currentIncident.id} opened for response coordination.`,
    `[INFO] Target asset ${targetAsset} identified with malicious active beacon.`,
    `[POLICY] Analyst approval mandatory before executing remediation playbooks.`
  ]);

  const playbooks = [
    {
      id: 'Isolate Endpoint',
      title: 'Quarantine Host WIN-CLIENT-01',
      description: 'Quarantines network traffic on host WIN-CLIENT-01 while keeping the SOC management channel intact.',
      targetDefault: 'WIN-CLIENT-01',
      icon: Lock,
      risk: 'High (Host Disruption)'
    },
    {
      id: 'Block Malicious IP',
      title: 'Perimeter Firewall Null-Route IP',
      description: 'Injects an emergency firewall DROP rule into Edge pfSense / Palo Alto for adversary IP 185.220.101.17.',
      targetDefault: '185.220.101.17',
      icon: ShieldAlert,
      risk: 'Medium (Egress Block)'
    },
    {
      id: 'Terminate Rogue Process',
      title: 'SIGKILL Malicious Process',
      description: 'Terminates powershell.exe (PID 4820) and rundll32.exe (PID 5912) across target endpoints.',
      targetDefault: 'powershell.exe (PID 4820)',
      icon: Zap,
      risk: 'Medium'
    },
    {
      id: 'Disable Compromised User',
      title: 'Lock Active Directory Account',
      description: 'Revokes active Kerberos TGT tickets and disables user CORP\\student on Domain Controller.',
      targetDefault: 'CORP\\student',
      icon: UserX,
      risk: 'Medium'
    }
  ];

  const handleExecutePlaybook = async () => {
    soundFx.playAlert();
    setExecuting(true);
    setExecutionLogs((prev) => [
      ...prev,
      `[EXEC] Initiating playbook: "${activePlaybook}" on target "${targetAsset}" by "${analystName}"...`
    ]);

    try {
      const res = await socApi.approveResponse(
        currentIncident.id,
        activePlaybook,
        targetAsset,
        analystName
      );

      setTimeout(() => {
        setExecutionLogs((prev) => [
          ...prev,
          `[SUCCESS] ${res.message || 'Playbook executed successfully.'}`,
          `[STATUS] Incident status updated to CONTAINED. Asset quarantine verified.`,
          `[AUDIT] Action logged to tamper-proof security log.`
        ]);
        setExecuting(false);
        soundFx.playSuccess();
        onPlaybookExecuted();
      }, 900);
    } catch {
      setExecuting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* 3D Incident Status Banner */}
      <CyberCard
        title={`Incident Containment Cockpit: ${currentIncident.id}`}
        eyebrow="ANALYST-IN-THE-LOOP RESPONSE"
        glow="red"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-base font-extrabold text-slate-900 flex items-center gap-2.5">
              {currentIncident.title}
              <SeverityBadge severity={currentIncident.severity} />
              <StatusBadge status={currentIncident.status} />
            </h4>
            <p className="text-xs text-slate-500">
              Affected Assets: <strong className="text-red-700 font-mono">WIN-CLIENT-01</strong>,{' '}
              <strong className="text-amber-700 font-mono">EDGE-FW-01</strong> • Assigned Analyst:{' '}
              {currentIncident.assignedAnalyst}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="badge-3d px-3.5 py-1.5 bg-blue-50 border border-blue-200 text-xs text-blue-700 font-bold">
              Correlated Alerts: <span className="font-mono">{currentIncident.relatedAlertIds.length} Alerts</span>
            </div>
          </div>
        </div>
      </CyberCard>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Playbooks List */}
        <div className="lg:col-span-6 space-y-4">
          <CyberCard title="Available Automated Response Playbooks" eyebrow="RESPONSE CATALOG">
            <div className="space-y-3">
              {playbooks.map((pb) => {
                const Icon = pb.icon;
                const isSelected = activePlaybook === pb.id;
                return (
                  <div
                    key={pb.id}
                    onClick={() => {
                      soundFx.playClick();
                      setActivePlaybook(pb.id);
                      setTargetAsset(pb.targetDefault);
                    }}
                    className={`card-3d p-4 cursor-pointer transition-all ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-500/20 shadow-md'
                        : 'hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`sphere-3d p-2.5 ${
                            isSelected
                              ? 'bg-blue-600 text-white'
                              : 'bg-slate-100 text-slate-600 border border-slate-200'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h5 className="text-sm font-bold text-slate-900">{pb.title}</h5>
                          <span className="text-[11px] text-slate-500 font-medium">Risk Level: {pb.risk}</span>
                        </div>
                      </div>
                      <span
                        className={`w-3.5 h-3.5 rounded-full border-2 transition-all ${
                          isSelected ? 'border-blue-600 bg-blue-600 shadow-xs' : 'border-slate-300'
                        }`}
                      />
                    </div>
                    <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">{pb.description}</p>
                  </div>
                );
              })}
            </div>
          </CyberCard>
        </div>

        {/* Execution & Terminal Console */}
        <div className="lg:col-span-6 space-y-4">
          <CyberCard
            title="Authorization & Playbook Execution"
            eyebrow="ANALYST CONTROLS"
            glow="amber"
          >
            <div className="space-y-4 text-xs font-mono">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-slate-500 font-sans font-bold uppercase">Target Asset</label>
                  <input
                    type="text"
                    value={targetAsset}
                    onChange={(e) => setTargetAsset(e.target.value)}
                    className="mt-1 w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-blue-700 font-bold focus:border-blue-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 font-sans font-bold uppercase">Authorized Analyst</label>
                  <input
                    type="text"
                    value={analystName}
                    onChange={(e) => setAnalystName(e.target.value)}
                    className="mt-1 w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 font-bold focus:border-blue-500 focus:bg-white"
                  />
                </div>
              </div>

              {/* Execution Action Button */}
              <div className="pt-2">
                <button
                  onClick={handleExecutePlaybook}
                  disabled={executing}
                  className="btn-3d btn-3d-danger w-full py-3.5 text-sm font-bold tracking-wide flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
                >
                  <Play className="w-4 h-4" />
                  {executing ? 'Executing Containment Playbook...' : `Authorize & Execute: ${activePlaybook}`}
                </button>
              </div>

              {/* Terminal Console */}
              <div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 font-sans font-bold uppercase tracking-wider mb-1.5">
                  <span className="flex items-center gap-1.5 text-blue-700">
                    <Terminal className="w-3.5 h-3.5" /> Containment Execution Terminal
                  </span>
                  <span className="text-slate-400">Live Stream</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-300 font-mono text-[11px] text-emerald-400 h-48 overflow-y-auto space-y-1 shadow-inner">
                  {executionLogs.map((log, idx) => (
                    <div key={idx} className="leading-relaxed">
                      {log.startsWith('[SUCCESS]') ? (
                        <span className="text-blue-300 font-bold">{log}</span>
                      ) : log.startsWith('[EXEC]') ? (
                        <span className="text-amber-300 font-semibold">{log}</span>
                      ) : (
                        <span>{log}</span>
                      )}
                    </div>
                  ))}
                  {executing && (
                    <div className="text-blue-400 animate-pulse">
                      &gt; Dispatching containment policy to endpoint sensor...
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CyberCard>
        </div>
      </div>
    </div>
  );
};
