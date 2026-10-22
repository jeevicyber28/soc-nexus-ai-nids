import React from 'react';
import { OverviewMetrics, Alert } from '../types';
import { CyberCard } from '../components/CyberCard';
import { SeverityBadge, StatusBadge } from '../components/StatBadge';
import {
  ShieldAlert,
  Activity,
  AlertTriangle,
  ArrowUpRight,
  TrendingUp,
  Server,
  Lock,
  Layers,
  CheckCircle2,
  Shield,
  Zap,
  ArrowRight
} from 'lucide-react';
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  CartesianGrid
} from 'recharts';
import { soundFx } from '../components/AudioAlerts';

interface DashboardHubProps {
  metrics: OverviewMetrics;
  onNavigate: (tabId: string) => void;
  onQuickContain: (alert: Alert) => void;
}

export const DashboardHub: React.FC<DashboardHubProps> = ({
  metrics,
  onNavigate,
  onQuickContain
}) => {
  const trafficTrendData = [
    { time: '10:00', throughput: 1420, attacks: 80 },
    { time: '10:05', throughput: 1890, attacks: 120 },
    { time: '10:10', throughput: 2300, attacks: 250 },
    { time: '10:15', throughput: 4800, attacks: 890 },
    { time: '10:20', throughput: 3900, attacks: 610 },
    { time: '10:25', throughput: 2800, attacks: 320 },
    { time: '10:30', throughput: 2100, attacks: 190 },
    { time: '10:35', throughput: 3100, attacks: 420 },
    { time: '10:40', throughput: 2450, attacks: 210 }
  ];

  const attackDistribution = [
    { name: 'DoS (SYN Flood)', value: 45, color: '#ef4444' },
    { name: 'Probe (Port Scan)', value: 25, color: '#f97316' },
    { name: 'R2L (Unauthorized)', value: 12, color: '#ffe17c' },
    { name: 'Normal Benign', value: 18, color: '#10b981' }
  ];

  return (
    <div className="space-y-6 select-none">
      {/* KPI Cards Row (Sage, Yellow, Charcoal, White) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Threat Score Gauge (Charcoal) */}
        <CyberCard variant="charcoal" shadow="lg" className="relative">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[11px] font-cabinet font-extrabold text-[#b7c6c2] uppercase tracking-wider">
                Threat Score Gauge
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl font-cabinet font-extrabold text-[#ffe17c] tracking-tight">
                  {metrics.threat_score}
                </span>
                <span className="text-xs text-[#b7c6c2]">/ 100</span>
              </div>
              <p className="mt-2 text-xs font-bold text-[#ef4444] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#ef4444] animate-pulse border border-black" />
                {metrics.defcon_level}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#ffe17c] text-black border-2 border-black flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_#000]">
              <ShieldAlert className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 w-full h-3 rounded-full bg-black border-2 border-gray-700 overflow-hidden p-0.5">
            <div
              className="bg-gradient-to-r from-amber-400 to-red-500 h-full rounded-full transition-all duration-700"
              style={{ width: `${metrics.threat_score}%` }}
            />
          </div>
        </CyberCard>

        {/* Card 2: AI Packets Inspected (Yellow) */}
        <CyberCard variant="yellow" shadow="lg">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[11px] font-cabinet font-extrabold text-black/70 uppercase tracking-wider">
                Total Packets Analyzed
              </span>
              <div className="mt-2 text-4xl font-cabinet font-extrabold text-black tracking-tight">
                {metrics.packets_inspected.toLocaleString()}
              </div>
              <p className="mt-2 text-xs font-bold text-black flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                100% Wire Speed &bull; Latency &lt; 1.4ms
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-black text-[#ffe17c] border-2 border-black flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_#000]">
              <Activity className="w-5 h-5" />
            </div>
          </div>
        </CyberCard>

        {/* Card 3: Active SIEM Alerts (Sage) */}
        <CyberCard variant="sage" shadow="lg">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[11px] font-cabinet font-extrabold text-black/70 uppercase tracking-wider">
                Correlated SIEM Alerts
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl font-cabinet font-extrabold text-black tracking-tight">
                  {metrics.critical_alerts + metrics.high_alerts}
                </span>
                <span className="text-xs font-bold text-red-700">
                  ({metrics.critical_alerts} Critical)
                </span>
              </div>
              <p className="mt-2 text-xs font-bold text-black/80">
                {metrics.open_alerts} Open &bull; {metrics.investigating_alerts} In Triage
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-black text-[#ffe17c] border-2 border-black flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_#000]">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
        </CyberCard>

        {/* Card 4: Active Incidents & Endpoints (White) */}
        <CyberCard variant="white" shadow="lg">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[11px] font-cabinet font-extrabold text-black/60 uppercase tracking-wider">
                Active Incidents
              </span>
              <div className="mt-2 text-4xl font-cabinet font-extrabold text-black tracking-tight">
                {metrics.active_incidents}
              </div>
              <p className="mt-2 text-xs font-bold text-black/80 flex items-center gap-1">
                <Server className="w-3.5 h-3.5 text-black" />
                {metrics.endpoints_monitored} Endpoints Under Guard
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#ffe17c] text-black border-2 border-black flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_#000]">
              <Lock className="w-5 h-5" />
            </div>
          </div>
        </CyberCard>
      </div>

      {/* Main Visualizations (Throughput Chart + Attack Pie) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Network Throughput Chart */}
        <CyberCard
          title="Network Traffic Throughput & Anomaly Surges"
          eyebrow="REAL-TIME TELEMETRY"
          variant="white"
          shadow="lg"
          className="lg:col-span-2"
          action={
            <button
              onClick={() => onNavigate('traffic')}
              className="bg-black text-[#ffe17c] hover:bg-[#171e19] px-3.5 py-1.5 text-xs flex items-center gap-1.5 font-cabinet font-extrabold rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
            >
              Open Live Stream <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          }
        >
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trafficTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="flowGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#171e19" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#171e19" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="attackGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="time" stroke="#000000" tick={{ fontSize: 11 }} />
                <YAxis stroke="#000000" tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '2px solid #000000',
                    borderRadius: '8px',
                    boxShadow: '4px 4px 0px 0px #000000',
                    fontSize: '11px',
                    fontWeight: 'bold',
                    color: '#000000'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="throughput"
                  name="Total Throughput (PPS)"
                  stroke="#000000"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#flowGlow)"
                />
                <Area
                  type="monotone"
                  dataKey="attacks"
                  name="Attack Packets"
                  stroke="#ef4444"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#attackGlow)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CyberCard>

        {/* Incident Distribution Donut */}
        <CyberCard
          title="Incident Vector Breakdown"
          eyebrow="CLASSIFICATION"
          variant="yellow"
          shadow="lg"
        >
          <div className="h-48 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={attackDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={4}
                  dataKey="value"
                  stroke="#000000"
                  strokeWidth={2}
                >
                  {attackDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '2px solid #000000',
                    borderRadius: '8px',
                    boxShadow: '3px 3px 0px 0px #000000',
                    fontSize: '11px',
                    fontWeight: 'bold'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs pt-3 border-t-2 border-black/20 font-bold">
            {attackDistribution.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5 truncate">
                <span className="w-3 h-3 rounded border border-black shrink-0" style={{ backgroundColor: item.color }} />
                <span className="truncate">{item.name}</span>
              </div>
            ))}
          </div>
        </CyberCard>
      </div>

      {/* Critical Triage Alerts Table */}
      <CyberCard
        title="High Priority Correlated Alerts (Immediate Action Required)"
        eyebrow="INCIDENT QUEUE"
        variant="white"
        shadow="lg"
        action={
          <button
            onClick={() => onNavigate('alerts')}
            className="bg-[#ffe17c] text-black hover:bg-yellow-300 px-3.5 py-1.5 text-xs font-cabinet font-extrabold rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all flex items-center gap-1"
          >
            All Alerts ({metrics.recent_alerts.length}) <ArrowRight className="w-3.5 h-3.5" />
          </button>
        }
      >
        <div className="rounded-xl overflow-x-auto border-2 border-black">
          <table className="w-full text-left text-xs font-mono">
            <thead className="border-b-2 border-black text-black uppercase tracking-wider text-[11px] bg-[#b7c6c2] font-cabinet font-extrabold">
              <tr>
                <th className="py-3 px-3.5">Severity</th>
                <th className="py-3 px-3.5">Title & Source</th>
                <th className="py-3 px-3.5">Affected Host</th>
                <th className="py-3 px-3.5">Attacker IP</th>
                <th className="py-3 px-3.5">Status</th>
                <th className="py-3 px-3.5 text-right">Quick Action</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black/10 bg-white">
              {metrics.recent_alerts.slice(0, 5).map((alert) => (
                <tr key={alert.id} className="hover:bg-[#ffe17c]/15 transition-colors">
                  <td className="py-3 px-3.5">
                    <SeverityBadge severity={alert.severity} />
                  </td>
                  <td className="py-3 px-3.5">
                    <div className="font-cabinet font-extrabold text-sm text-black">{alert.title}</div>
                    <div className="text-[10px] text-black/60 font-satoshi">{alert.source}</div>
                  </td>
                  <td className="py-3 px-3.5 font-bold text-black">{alert.host}</td>
                  <td className="py-3 px-3.5 font-bold text-black">{alert.sourceIp}</td>
                  <td className="py-3 px-3.5">
                    <StatusBadge status={alert.status} />
                  </td>
                  <td className="py-3 px-3.5 text-right">
                    <button
                      onClick={() => {
                        soundFx.playAlert();
                        onQuickContain(alert);
                      }}
                      className="bg-black text-[#ffe17c] hover:bg-[#171e19] px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] text-[11px] font-cabinet font-extrabold hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
                    >
                      Contain Threat
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CyberCard>
    </div>
  );
};
