import React, { useEffect, useState } from 'react';
import { dashboardApi } from '../services/api';
import { DashboardStats } from '../types';
import { CyberCard } from '../components/CyberCard';
import {
  BarChart3,
  ShieldAlert,
  Zap,
  Layers,
  RefreshCw,
  TrendingUp,
  Target,
  Server,
  Activity
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export const TrafficAnalytics: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const data = await dashboardApi.getStats();
      setStats(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const attackBreakdown = [
    { name: 'DoS (SYN Flood)', count: 240, color: '#ef4444' },
    { name: 'Probe (Portscan)', count: 120, color: '#f59e0b' },
    { name: 'R2L (FTP Access)', count: 45, color: '#8b5cf6' },
    { name: 'U2R (Root Exploit)', count: 12, color: '#ec4899' }
  ];

  const portDistribution = [
    { port: 'Port 80 (HTTP)', attacks: 195 },
    { port: 'Port 443 (HTTPS)', attacks: 140 },
    { port: 'Port 22 (SSH)', attacks: 92 },
    { port: 'Port 21 (FTP)', attacks: 58 },
    { port: 'Port 445 (SMB)', attacks: 38 }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96 text-blue-600 font-mono text-sm">
        <RefreshCw className="w-6 h-6 animate-spin mr-2" /> Loading Security Analytics...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2.5">
            <BarChart3 className="w-6 h-6 text-purple-600" /> Advanced Threat & Traffic Analytics
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Deep-dive network intrusion attack patterns, protocol vulnerabilities, and targeted endpoints.
          </p>
        </div>

        <button
          onClick={fetchStats}
          className="btn-3d btn-3d-secondary px-3.5 py-2 text-xs font-semibold gap-1.5 shadow-xs text-slate-700"
        >
          <RefreshCw className="w-3.5 h-3.5 text-blue-600" />
          Refresh Metrics
        </button>
      </div>

      {/* 3D Analytics KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <CyberCard glow="red">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Primary Threat Vector
          </span>
          <h3 className="text-2xl font-extrabold text-red-600 font-mono mt-1">DoS (Denial of Service)</h3>
          <p className="text-xs text-slate-500 mt-1">
            High-volume SYN floods with abnormal <code className="text-red-700 font-bold">S0</code> flag clusters
          </p>
        </CyberCard>

        <CyberCard glow="cyan">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Most Frequent Protocol
          </span>
          <h3 className="text-2xl font-extrabold text-blue-600 font-mono mt-1">TCP / Web Services</h3>
          <p className="text-xs text-slate-500 mt-1">
            Represents 78% of active inspection flows traversing the edge firewall
          </p>
        </CyberCard>

        <CyberCard glow="emerald">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Average Detection Confidence
          </span>
          <h3 className="text-2xl font-extrabold text-emerald-600 font-mono mt-1">96.7%</h3>
          <p className="text-xs text-slate-500 mt-1">
            Supervised Random Forest ensemble validation on test packets
          </p>
        </CyberCard>
      </div>

      {/* Detailed Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CyberCard
          title="Intrusion Frequency Trend"
          eyebrow="ANOMALY VELOCITY"
          glow="amber"
        >
          <div className="h-68 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats?.time_series || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} domain={[0.8, 1.0]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderColor: '#e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    fontSize: '11px'
                  }}
                />
                <Area
                  type="stepAfter"
                  dataKey="confidence"
                  name="Confidence Score"
                  stroke="#8b5cf6"
                  strokeWidth={2.5}
                  fill="url(#trendGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CyberCard>

        <CyberCard
          title="Protocol Intrusion Breakdown"
          eyebrow="TRANSPORT CORRELATION"
          glow="emerald"
        >
          <div className="h-68 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={Object.entries(stats?.protocol_distribution || {}).map(([p, c]) => ({ protocol: p, count: c }))}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <XAxis dataKey="protocol" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderColor: '#e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    fontSize: '11px'
                  }}
                />
                <Bar dataKey="count" name="Observed Count" fill="#059669" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CyberCard>
      </div>

      {/* Detailed Charts Row 2: Top Attacked Ports & Attack Signatures */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CyberCard
          title="Top Targeted Destination Ports"
          eyebrow="INGRESS EXPOSURE"
          glow="cyan"
        >
          <div className="h-60 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={portDistribution} layout="vertical" margin={{ left: 20, right: 20 }}>
                <XAxis type="number" stroke="#94a3b8" fontSize={11} />
                <YAxis dataKey="port" type="category" stroke="#64748b" fontSize={11} width={110} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderColor: '#e2e8f0',
                    borderRadius: '8px',
                    fontSize: '11px'
                  }}
                />
                <Bar dataKey="attacks" name="Attack Incidents" fill="#2563eb" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CyberCard>

        <CyberCard
          title="Attack Signatures Distribution"
          eyebrow="THREAT CLUSTER"
          glow="red"
        >
          <div className="space-y-4 pt-2">
            {attackBreakdown.map((item) => (
              <div key={item.name} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700">{item.name}</span>
                  <span className="font-mono text-slate-900">{item.count} attacks</span>
                </div>
                <div className="groove-3d w-full h-2.5 rounded-full overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full transition-all duration-500 shadow-xs"
                    style={{
                      width: `${(item.count / 240) * 100}%`,
                      backgroundColor: item.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CyberCard>
      </div>
    </div>
  );
};
