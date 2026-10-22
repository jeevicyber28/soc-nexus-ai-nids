import React, { useState, useEffect } from 'react';
import { logsApi, trafficApi } from '../services/api';
import { AuditLog, TrafficEvent } from '../types';
import { FileText, Search, Activity, RefreshCw, Download, Filter, ShieldCheck, ShieldAlert } from 'lucide-react';
import { CyberCard } from '../components/CyberCard';
import { VerdictBadge } from '../components/StatBadge';

export const TrafficLogs: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'traffic' | 'audit'>('traffic');
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [trafficLogs, setTrafficLogs] = useState<TrafficEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [predictionFilter, setPredictionFilter] = useState<'ALL' | 'ATTACK' | 'NORMAL'>('ALL');
  const [protocolFilter, setProtocolFilter] = useState<'ALL' | 'TCP' | 'UDP' | 'ICMP'>('ALL');

  const fetchLogs = async () => {
    setLoading(true);
    try {
      if (activeSubTab === 'audit') {
        const data = await logsApi.getAuditLogs(undefined, search);
        setAuditLogs(data);
      } else {
        const pred = predictionFilter === 'ALL' ? undefined : predictionFilter;
        const proto = protocolFilter === 'ALL' ? undefined : protocolFilter;
        const data = await trafficApi.getHistory(100, pred, proto, search);
        setTrafficLogs(data);
      }
    } catch (e) {
      console.error('Failed to load logs', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [activeSubTab, search, predictionFilter, protocolFilter]);

  const exportCSV = () => {
    let headers = '';
    let rows = '';

    if (activeSubTab === 'traffic') {
      headers = 'ID,Timestamp,Source IP,Destination IP,Protocol,Prediction,Attack Type,Confidence,Model\n';
      rows = trafficLogs.map(t => 
        `"${t.id}","${t.timestamp}","${t.source_ip}","${t.destination_ip}","${t.protocol}","${t.prediction}","${t.attack_type}","${(t.confidence * 100).toFixed(1)}%","${t.model_name}"`
      ).join('\n');
    } else {
      headers = 'Log ID,Timestamp,User,Action Event,Endpoint,Client IP\n';
      rows = auditLogs.map(a => 
        `"${a.id}","${a.timestamp}","${a.user_email}","${a.action}","${a.endpoint}","${a.ip_address}"`
      ).join('\n');
    }

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${activeSubTab}_logs_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2.5">
            <FileText className="w-6 h-6 text-blue-600" /> Security Audit & Traffic History Logs
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Historical packet records, ML classification decisions, and immutable SOC audit trail.
          </p>
        </div>

        {/* Subtabs Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
          <button
            onClick={() => setActiveSubTab('traffic')}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition-all ${
              activeSubTab === 'traffic'
                ? 'btn-3d-primary text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Traffic Flow Logs ({trafficLogs.length})
          </button>
          <button
            onClick={() => setActiveSubTab('audit')}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition-all ${
              activeSubTab === 'audit'
                ? 'btn-3d-primary text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            SOC Audit Trail ({auditLogs.length})
          </button>
        </div>
      </div>

      {/* Filter and Action Bar */}
      <div className="card-3d p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          {/* Search Box */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={activeSubTab === 'traffic' ? "Search IP, Attack Type, Protocol..." : "Search User, Action, Endpoint..."}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
            />
          </div>

          {/* Traffic Filters */}
          {activeSubTab === 'traffic' && (
            <>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-500">Verdict:</span>
                <select
                  value={predictionFilter}
                  onChange={(e) => setPredictionFilter(e.target.value as any)}
                  className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500"
                >
                  <option value="ALL">All Verdicts</option>
                  <option value="ATTACK">Attacks Only</option>
                  <option value="NORMAL">Normal Only</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-500">Protocol:</span>
                <select
                  value={protocolFilter}
                  onChange={(e) => setProtocolFilter(e.target.value as any)}
                  className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500"
                >
                  <option value="ALL">All Protocols</option>
                  <option value="TCP">TCP</option>
                  <option value="UDP">UDP</option>
                  <option value="ICMP">ICMP</option>
                </select>
              </div>
            </>
          )}
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={exportCSV}
            className="btn-3d btn-3d-secondary px-3.5 py-2 text-xs font-semibold gap-1.5 shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-slate-600" />
            Export CSV
          </button>
          <a
            href="http://localhost:8000/api/traffic/export-pcap"
            download="soc_nexus_wireshark.pcap"
            className="bg-[#005fb8] text-white px-3.5 py-2 text-xs font-bold rounded-xl border border-blue-700 shadow-sm flex items-center gap-1.5 hover:bg-blue-700 transition-all"
            title="Download standard PCAP capture file for Wireshark inspection"
          >
            <Download className="w-3.5 h-3.5" />
            <span>🦈 Export PCAP (Wireshark)</span>
          </a>
          <button
            onClick={fetchLogs}
            className="btn-3d btn-3d-secondary px-3 py-2 text-xs font-semibold gap-1.5 shadow-xs text-slate-700"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-blue-600' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* 3D Elevated Table Container */}
      <div className="card-3d overflow-hidden p-0">
        <div className="overflow-x-auto">
          {activeSubTab === 'traffic' ? (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-mono uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4"># ID</th>
                  <th className="py-3 px-4">Timestamp</th>
                  <th className="py-3 px-4">Process / App</th>
                  <th className="py-3 px-4">Source IP : Port</th>
                  <th className="py-3 px-4">Destination IP : Port</th>
                  <th className="py-3 px-4">Protocol</th>
                  <th className="py-3 px-4">Prediction</th>
                  <th className="py-3 px-4">Attack Signature</th>
                  <th className="py-3 px-4">Confidence</th>
                  <th className="py-3 px-4">Classifier Engine</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono text-slate-800">
                {trafficLogs.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="py-12 text-center text-slate-400">
                      No matching traffic logs recorded.
                    </td>
                  </tr>
                ) : (
                  trafficLogs.map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4 font-bold text-slate-400">#{t.id}</td>
                      <td className="py-3 px-4 text-slate-500">
                        {t.timestamp ? t.timestamp.split('T')[1]?.slice(0, 8) || t.timestamp : 'Just now'}
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-100 border border-slate-300 text-slate-800">
                          {t.process || 'Wi-Fi Frame'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-900 font-bold">{t.source_ip}:{t.source_port}</td>
                      <td className="py-3 px-4 text-slate-700">{t.destination_ip}:{t.destination_port}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                          {t.protocol}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold border ${
                          t.prediction === 'ATTACK'
                            ? 'bg-red-50 text-red-700 border-red-200'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        }`}>
                          {t.prediction}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-900">{t.attack_type}</td>
                      <td className="py-3 px-4 font-bold text-slate-800">
                        {(t.confidence * 100).toFixed(1)}%
                      </td>
                      <td className="py-3 px-4 text-slate-500">{t.model_name}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-mono uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4">Log ID</th>
                  <th className="py-3 px-4">Timestamp</th>
                  <th className="py-3 px-4">Security Analyst</th>
                  <th className="py-3 px-4">Action Event</th>
                  <th className="py-3 px-4">Target Resource / Endpoint</th>
                  <th className="py-3 px-4">Origin IP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono text-slate-800">
                {auditLogs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">
                      No audit trail logs recorded.
                    </td>
                  </tr>
                ) : (
                  auditLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4 font-bold text-blue-600">#{log.id}</td>
                      <td className="py-3 px-4 text-slate-500">{new Date(log.timestamp).toLocaleString()}</td>
                      <td className="py-3 px-4 font-bold text-slate-900">{log.user_email}</td>
                      <td className="py-3 px-4 text-emerald-700 font-bold">{log.action}</td>
                      <td className="py-3 px-4 text-slate-600">{log.endpoint || 'System Sensor'}</td>
                      <td className="py-3 px-4 text-slate-500">{log.ip_address}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
