import React, { useState } from 'react';
import { Endpoint } from '../types';
import { CyberCard } from '../components/CyberCard';
import { SeverityBadge, StatusBadge } from '../components/StatBadge';
import {
  Laptop,
  Server,
  Lock,
  Unlock,
  Cpu
} from 'lucide-react';
import { soundFx } from '../components/AudioAlerts';

interface EndpointsForensicsProps {
  endpoints: Endpoint[];
  onToggleIsolation: (hostname: string) => void;
}

export const EndpointsForensics: React.FC<EndpointsForensicsProps> = ({
  endpoints,
  onToggleIsolation
}) => {
  const [selectedHost, setSelectedHost] = useState<Endpoint>(endpoints[0]);

  return (
    <div className="space-y-6">
      <CyberCard
        title="Asset Health & Endpoint Forensics"
        eyebrow="ENDPOINT DETECTION & RESPONSE"
      >
        <p className="text-xs text-slate-500">
          Live endpoint agent health, running process trees, and network sockets monitored across enterprise infrastructure.
        </p>
      </CyberCard>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Host Cards List */}
        <div className="lg:col-span-4 space-y-3">
          {endpoints.map((ep) => {
            const isSelected = selectedHost?.hostname === ep.hostname;
            const isCritical = ep.risk === 'Critical';
            return (
              <div
                key={ep.hostname}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedHost(ep);
                }}
                className={`card-3d p-4 cursor-pointer transition-all ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/40 ring-2 ring-blue-500/20 shadow-md'
                    : 'hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`sphere-3d p-2.5 border ${
                        isCritical
                          ? 'bg-red-50 border-red-200 text-red-600'
                          : 'bg-slate-100 border-slate-200 text-slate-600'
                      }`}
                    >
                      {ep.hostname.includes('SRV') ? <Server className="w-5 h-5" /> : <Laptop className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{ep.hostname}</h4>
                      <span className="text-xs font-mono font-bold text-blue-700">{ep.ip}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <SeverityBadge severity={ep.risk} />
                    <div className="mt-1">
                      <StatusBadge status={ep.status} />
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
                  <span>OS: {ep.os}</span>
                  <span>{ep.last_seen}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Host Process Tree & Isolation Controls */}
        <div className="lg:col-span-8">
          {selectedHost && (
            <CyberCard
              title={`Forensics & Process Tree: ${selectedHost.hostname}`}
              eyebrow="HOST DETAILS"
              glow={selectedHost.risk === 'Critical' ? 'red' : 'none'}
              action={
                <button
                  onClick={() => {
                    soundFx.playAlert();
                    onToggleIsolation(selectedHost.hostname);
                  }}
                  className={`btn-3d px-4 py-2 text-xs flex items-center gap-2 font-bold shadow-xs ${
                    selectedHost.status === 'Isolated'
                      ? 'btn-3d-primary text-white'
                      : 'btn-3d-danger text-white'
                  }`}
                >
                  {selectedHost.status === 'Isolated' ? (
                    <>
                      <Unlock className="w-3.5 h-3.5" /> Reconnect Host
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" /> Isolate Endpoint
                    </>
                  )}
                </button>
              }
            >
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-bold">Active User</span>
                    <div className="font-bold text-slate-900 mt-0.5">{selectedHost.active_user}</div>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-bold">EDR Agent</span>
                    <div className="font-bold text-blue-700 mt-0.5">{selectedHost.agent}</div>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-bold">Quarantine State</span>
                    <div className={`font-bold mt-0.5 ${selectedHost.status === 'Isolated' ? 'text-red-600 font-extrabold' : 'text-emerald-700'}`}>
                      {selectedHost.isolation_state}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-bold">Active Sockets</span>
                    <div className="font-bold text-slate-800 mt-0.5 font-mono">14 Open Connections</div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-slate-800 font-bold flex items-center gap-1.5">
                      <Cpu className="w-4 h-4 text-blue-600" /> Active Processes & Command Lines
                    </span>
                    <span className="text-xs text-slate-500 font-mono">
                      {selectedHost.processes.length} Processes Inspected
                    </span>
                  </div>

                  <div className="card-3d overflow-x-auto p-0 border border-slate-200">
                    <table className="w-full text-left text-xs font-mono">
                      <thead className="border-b border-slate-200 text-[11px] text-slate-500 uppercase bg-slate-50 font-bold font-sans">
                        <tr>
                          <th className="py-2.5 px-3">Process</th>
                          <th className="py-2.5 px-3">PID</th>
                          <th className="py-2.5 px-3">Risk Assessment</th>
                          <th className="py-2.5 px-3">Command Line</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {selectedHost.processes.map((proc) => (
                          <tr
                            key={proc.pid}
                            className={proc.risk === 'Suspicious' ? 'bg-red-50/70 text-red-900 font-semibold' : 'text-slate-700'}
                          >
                            <td className="py-2.5 px-3 font-bold text-slate-900">{proc.name}</td>
                            <td className="py-2.5 px-3 text-blue-700 font-bold">{proc.pid}</td>
                            <td className="py-2.5 px-3">
                              <span
                                className={`badge-3d px-2 py-0.5 text-[10px] uppercase font-bold border ${
                                  proc.risk === 'Suspicious'
                                    ? 'bg-red-100 border-red-300 text-red-800'
                                    : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                                }`}
                              >
                                {proc.risk}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 font-mono text-[11px] text-slate-600 break-all">
                              {proc.cmd}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </CyberCard>
          )}
        </div>
      </div>
    </div>
  );
};
