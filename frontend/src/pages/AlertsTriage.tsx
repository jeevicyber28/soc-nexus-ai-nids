import React, { useState } from 'react';
import { Alert, Severity, AlertStatus } from '../types';
import { CyberCard } from '../components/CyberCard';
import { SeverityBadge, StatusBadge } from '../components/StatBadge';
import {
  ShieldAlert,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Layers,
  ChevronRight,
  Bot,
  Zap
} from 'lucide-react';
import { soundFx } from '../components/AudioAlerts';
import { mcpApi } from '../services/api';

interface AlertsTriageProps {
  alerts: Alert[];
  onAlertStatusChange: (alertId: number, status: AlertStatus) => void;
  onSelectPlaybook: (alert: Alert) => void;
}

export const AlertsTriage: React.FC<AlertsTriageProps> = ({
  alerts,
  onAlertStatusChange,
  onSelectPlaybook
}) => {
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(alerts[0] || null);
  const [filterSeverity, setFilterSeverity] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filtered = alerts.filter((a) => {
    if (filterSeverity !== 'ALL' && a.severity !== filterSeverity) return false;
    if (filterStatus !== 'ALL' && a.status !== filterStatus) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        a.title.toLowerCase().includes(q) ||
        a.host.toLowerCase().includes(q) ||
        a.sourceIp.toLowerCase().includes(q) ||
        a.source.toLowerCase().includes(q) ||
        a.techniqueId.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleStatusUpdate = async (newStatus: AlertStatus) => {
    if (!selectedAlert) return;
    soundFx.playClick();
    onAlertStatusChange(selectedAlert.id, newStatus);
    setSelectedAlert({ ...selectedAlert, status: newStatus });
  };

  return (
    <div className="space-y-6">
      {/* 3D Filter Bar */}
      <CyberCard className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search alert by Title, Host, IP..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 w-64 shadow-xs"
              />
            </div>

            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-bold focus:outline-none focus:border-blue-500"
            >
              <option value="ALL">All Severities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-bold focus:outline-none focus:border-blue-500"
            >
              <option value="ALL">All Statuses</option>
              <option value="Open">Open</option>
              <option value="Investigating">Investigating</option>
              <option value="Contained">Contained</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          <div className="text-xs text-slate-500 font-medium">
            Showing <strong className="text-slate-900 font-bold">{filtered.length}</strong> of {alerts.length} Correlated Alerts
          </div>
        </div>
      </CyberCard>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Alerts List */}
        <div className="lg:col-span-7 space-y-3">
          {filtered.map((alert) => {
            const isSelected = selectedAlert?.id === alert.id;
            return (
              <div
                key={alert.id}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedAlert(alert);
                }}
                className={`card-3d p-4 cursor-pointer transition-all ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/40 shadow-md ring-2 ring-blue-500/30'
                    : 'hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono font-bold text-blue-700">#{alert.id}</span>
                    <SeverityBadge severity={alert.severity} />
                    <StatusBadge status={alert.status} />
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    {alert.timestamp.slice(11, 19)} UTC
                  </span>
                </div>

                <h4 className="mt-2 text-sm font-bold text-slate-900 tracking-tight">{alert.title}</h4>
                <p className="mt-1 text-xs text-slate-600 line-clamp-2 leading-relaxed">{alert.description}</p>

                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-100 pt-2.5">
                  <div className="flex items-center gap-3">
                    <span>Source: <strong className="text-slate-800">{alert.source}</strong></span>
                    <span>Host: <strong className="text-blue-700 font-mono">{alert.host}</strong></span>
                  </div>
                  <span className="badge-3d px-2 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-mono border border-blue-200 font-bold">
                    {alert.techniqueId}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Alert Details */}
        <div className="lg:col-span-5">
          {selectedAlert ? (
            <CyberCard
              title={`Alert Details #${selectedAlert.id}`}
              eyebrow="CORRELATED EVIDENCE"
              glow={selectedAlert.severity === 'Critical' ? 'red' : 'cyan'}
              className="sticky top-20"
            >
              <div className="space-y-4 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <SeverityBadge severity={selectedAlert.severity} />
                    <StatusBadge status={selectedAlert.status} />
                  </div>
                  <h4 className="text-sm font-extrabold text-slate-900 leading-snug">{selectedAlert.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{selectedAlert.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] text-slate-500 font-bold uppercase">Target Host</span>
                    <div className="font-bold text-slate-900 mt-1 font-mono">{selectedAlert.host}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] text-slate-500 font-bold uppercase">Source IP (Attacker)</span>
                    <div className="font-bold text-red-600 mt-1 font-mono">{selectedAlert.sourceIp}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] text-slate-500 font-bold uppercase">Destination IP</span>
                    <div className="font-bold text-slate-700 mt-1 font-mono">{selectedAlert.destinationIp}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] text-slate-500 font-bold uppercase">MITRE ATT&CK</span>
                    <div className="font-bold text-blue-700 mt-1 font-mono">{selectedAlert.techniqueId}</div>
                  </div>
                </div>

                {selectedAlert.process && (
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] text-blue-700 font-bold uppercase">
                      Executed Process / Payload
                    </span>
                    <div className="mt-1 font-mono text-[11px] text-slate-800 break-all bg-white p-2.5 rounded-lg border border-slate-200">
                      {selectedAlert.process}
                    </div>
                  </div>
                )}

                {/* Workflow Transitions */}
                <div>
                  <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">
                    Update Alert Status
                  </span>
                  <div className="grid grid-cols-4 gap-2 mt-2">
                    {(['Open', 'Investigating', 'Contained', 'Resolved'] as AlertStatus[]).map((st) => (
                      <button
                        key={st}
                        onClick={() => handleStatusUpdate(st)}
                        className={`btn-3d py-2 text-xs font-bold ${
                          selectedAlert.status === st
                            ? 'btn-3d-primary text-white shadow-xs'
                            : 'btn-3d-secondary text-slate-700'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2 space-y-2">
                  <button
                    onClick={async () => {
                      soundFx.playAlert();
                      await mcpApi.triageAlert(selectedAlert.id);
                      soundFx.playSuccess();
                      onAlertStatusChange(selectedAlert.id, 'Contained');
                    }}
                    className="w-full bg-[#ffe17c] text-black hover:bg-yellow-300 py-3 text-xs font-cabinet font-extrabold uppercase rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] flex items-center justify-center gap-2 hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
                  >
                    <Bot className="w-4 h-4" />
                    <span>Auto-Investigate with MCP Agent</span>
                  </button>

                  <button
                    onClick={() => {
                      soundFx.playAlert();
                      onSelectPlaybook(selectedAlert);
                    }}
                    className="w-full bg-[#ef4444] text-white hover:bg-red-600 py-3 text-xs font-cabinet font-extrabold uppercase rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] flex items-center justify-center gap-2 hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
                  >
                    <ShieldAlert className="w-4 h-4 text-white" />
                    Open Containment Playbook
                  </button>
                </div>
              </div>
            </CyberCard>
          ) : (
            <div className="py-20 text-center text-xs text-slate-400">
              Select an alert from the queue to view forensic details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
