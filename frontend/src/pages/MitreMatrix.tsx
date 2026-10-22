import React, { useState } from 'react';
import { MitreTechniqueItem } from '../types';
import { CyberCard } from '../components/CyberCard';
import {
  KeyRound,
  ShieldAlert,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { soundFx } from '../components/AudioAlerts';

interface MitreMatrixProps {
  matrix: MitreTechniqueItem[];
  onSelectAlert: (alertId: number) => void;
}

export const MitreMatrix: React.FC<MitreMatrixProps> = ({ matrix, onSelectAlert }) => {
  const [selectedTechnique, setSelectedTechnique] = useState<MitreTechniqueItem>(matrix[1] || matrix[0]);

  const tactics = [
    'Reconnaissance',
    'Initial Access',
    'Execution',
    'Persistence',
    'Discovery',
    'Command & Control',
    'Impact'
  ];

  return (
    <div className="space-y-6">
      <CyberCard
        title="MITRE ATT&CK Enterprise Matrix Navigator"
        eyebrow="TACTICAL THREAT COVERAGE"
      >
        <p className="text-xs text-slate-500">
          Adversary tactics and techniques actively correlated against live SIEM alerts, ML detections, and endpoint telemetry.
        </p>
      </CyberCard>

      {/* 3D Tactic Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">
        {tactics.map((tactic) => {
          const techniques = matrix.filter((m) =>
            m.tactic.toLowerCase().includes(tactic.toLowerCase()) ||
            tactic.toLowerCase().includes(m.tactic.toLowerCase())
          );
          return (
            <div key={tactic} className="space-y-2.5">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center shadow-xs">
                <span className="text-xs font-bold text-slate-800 tracking-wide">
                  {tactic}
                </span>
              </div>

              <div className="space-y-2">
                {techniques.length > 0 ? (
                  techniques.map((tech) => {
                    const isSelected = selectedTechnique?.technique_id === tech.technique_id;
                    return (
                      <div
                        key={tech.technique_id}
                        onClick={() => {
                          soundFx.playClick();
                          setSelectedTechnique(tech);
                        }}
                        className={`card-3d p-3 cursor-pointer transition-all ${
                          isSelected
                            ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-500/20 shadow-md'
                            : 'hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] mb-1 font-mono">
                          <span className="font-bold text-blue-700">{tech.technique_id}</span>
                          <span className="badge-3d px-1.5 py-0.2 bg-red-50 text-red-700 border border-red-200 text-[10px] font-bold">
                            {tech.alerts.length} Alert
                          </span>
                        </div>
                        <div className="text-xs font-bold text-slate-900 leading-tight">
                          {tech.technique_name}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="p-3.5 rounded-xl border border-dashed border-slate-200 text-center text-xs text-slate-400 font-medium">
                    No detections
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Technique Details */}
      {selectedTechnique && (
        <CyberCard
          title={`Technique Details: ${selectedTechnique.technique_id} – ${selectedTechnique.technique_name}`}
          eyebrow={`TACTIC: ${selectedTechnique.tactic.toUpperCase()}`}
          glow="cyan"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs">
            <div className="lg:col-span-2 space-y-4">
              <div>
                <span className="text-[11px] text-slate-500 font-bold uppercase">Description</span>
                <p className="mt-1 text-slate-700 leading-relaxed p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  {selectedTechnique.description}
                </p>
              </div>

              <div>
                <span className="text-[11px] text-slate-500 font-bold uppercase">Threat Hunting Strategy</span>
                <div className="groove-3d mt-1 p-3.5 space-y-2 text-slate-700 font-mono text-xs">
                  <div className="flex items-start gap-2">
                    <span className="text-blue-700 font-bold">&gt;</span>
                    <span>Monitor process creation logs (Event ID 4688, Sysmon Event ID 1) for abnormal command-line switches and temporary path execution.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-blue-700 font-bold">&gt;</span>
                    <span>Inspect live packet captures for high `count` values (&gt;150/sec) and `serror_rate` spikes identifying SYN flood attacks.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Linked Live Alerts */}
            <div className="space-y-3">
              <span className="text-[11px] text-slate-500 font-bold uppercase">
                Linked Active Workspace Alerts
              </span>
              <div className="space-y-2">
                {selectedTechnique.alerts.map((alertId) => (
                  <div
                    key={alertId}
                    onClick={() => onSelectAlert(alertId)}
                    className="card-3d p-3 cursor-pointer flex items-center justify-between hover:border-blue-400"
                  >
                    <div>
                      <div className="font-bold text-blue-700 font-mono">Alert #{alertId}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">Active Investigation</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-blue-600" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CyberCard>
      )}
    </div>
  );
};
